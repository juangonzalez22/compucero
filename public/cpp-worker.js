// public/cpp-worker.js

self.postMessage({ type: "ready" });

self.onmessage = async (event) => {
  // NUEVO: Ahora extraemos "stdin" desde Astro
  const { type, code, stdin } = event.data;

  if (type === "run") {
    try {
      self.postMessage({ type: "stdout", data: "Compilando código de C++...\n" });

      const response = await fetch("https://wandbox.org/api/compile.json", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          code: code,
          compiler: "gcc-head",
          options: "warning,gnu++1y",
          // NUEVO: Inyectamos los datos del usuario aquí
          stdin: stdin || "" 
        })
      });

      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

      const data = await response.json();

      if (data.compiler_error) {
        self.postMessage({ type: "error", data: `⚠️ Error de Compilación:\n${data.compiler_error}` });
      }

      if (data.program_output) {
        self.postMessage({ type: "stdout", data: data.program_output });
      }

      self.postMessage({ type: "done", data: `\n[Proceso finalizado con código ${data.status}]` });

    } catch (err) {
      self.postMessage({ type: "error", data: `Error de conexión:\n${err.message}` });
    }
  }
};