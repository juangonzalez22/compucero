import { atom, map } from "nanostores";

export type WebFile = "html" | "css" | "js";
export type LabLanguage = "web" | "python" | "cpp";

export const defaultCode: Record<WebFile | "python", string> = {
  html: `<h1>Hola Mundo</h1>

<p id="texto">Haz clic en el botón.</p>

<button onclick="saludar()">
  Cambiar texto
</button>`,

  css: `body {
  font-family: sans-serif;
  padding: 20px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}`,

  js: `function saludar() {
  document.getElementById("texto").textContent =
    "¡Hola desde JavaScript!";
}`,

  python: `print("Hola Mundo")`,
};

export const $isOpen = atom<boolean>(false);
export const $activeLanguage = atom<LabLanguage>("web");
export const $activeWebFile = atom<WebFile>("html");

export const $code = map<Record<string, string>>({
  html: `<h1>Hola Mundo</h1>

<p id="texto">Haz clic en el botón.</p>

<button onclick="saludar()">
  Cambiar texto
</button>`,

  css: `body {
  font-family: sans-serif;
  padding: 20px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}`,

  js: `function saludar() {
  document.getElementById("texto").textContent =
    "¡Hola desde JavaScript!";
}`,

  python: `print("Hola Mundo")`,

  cpp: `#include <iostream>

int main() {
    std::cout << "Hola Mundo" << std::endl;
    return 0;
}`,
});