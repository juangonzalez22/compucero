importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js");

let pyodide;
let inputBufferView = null;

async function init() {
  try {
    pyodide = await loadPyodide();

    // 1. Exponer una función para enviar el prompt sin saltos de línea
    self.sendPrompt = (text) => {
      self.postMessage({ type: "prompt", data: text });
    };

    // 2. Parchear builtins.input en Python
    await pyodide.runPythonAsync(`
import builtins
import js

_original_input = builtins.input

def _custom_input(prompt=""):
    if prompt:
        js.sendPrompt(str(prompt))
    return _original_input() # Llama al input real, pero ya sin el texto

builtins.input = _custom_input
    `);

    // Salida estándar
    pyodide.setStdout({
      batched: (text) => {
        self.postMessage({
          type: "stdout",
          data: text,
        });
      },
    });

    // Errores
    pyodide.setStderr({
      batched: (text) => {
        self.postMessage({
          type: "stderr",
          data: text,
        });
      },
    });

    // Entrada estándar (ahora 100% síncrona)
    pyodide.setStdin({
      stdin: () => {
        if (!inputBufferView) {
          throw new Error("SharedArrayBuffer no configurado para stdin.");
        }

        self.postMessage({ type: "input" });

        Atomics.wait(inputBufferView, 0, 0);

        const length = inputBufferView[1];
        let text = "";

        for (let i = 0; i < length; i++) {
          text += String.fromCharCode(inputBufferView[2 + i]);
        }

        Atomics.store(inputBufferView, 0, 0);

        return text + "\n";
      },
    });

    self.postMessage({
      type: "ready",
    });
  } catch (err) {
    self.postMessage({
      type: "error",
      data: `No se pudo cargar el entorno de Python: ${String(err)}`,
    });
  }
}

const ready = init();

self.onmessage = async (event) => {
  await ready;

  const { type, code, buffer } = event.data;

  if (buffer instanceof SharedArrayBuffer) {
    inputBufferView = new Int32Array(buffer);
  }

  if (type === "run") {
    try {
      await pyodide.runPythonAsync(code);

      self.postMessage({
        type: "done",
      });
    } catch (err) {
      self.postMessage({
        type: "error",
        data: String(err),
      });
    }
  }
};