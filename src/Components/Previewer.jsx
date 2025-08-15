import { useState } from "react";
import { marked } from "marked";

const defaultMarkdown = `# Encabezado H1
## Subencabezado H2
[Enlace](https://freecodecamp.org)
\`Código en línea\`

\`\`\`
Bloque de código
console.log("Hola mundo")
\`\`\`

- Ítem de lista
> Cita

![Imagen](https://via.placeholder.com/150)
**Texto en negrita**
`;

export default function Previewer() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Markdown Previewer</h2>
      <div className="row">
        {/* Editor */}
        <div className="col-md-6 mb-3">
          <label htmlFor="editor" className="form-label">Editor</label>
          <textarea
            id="editor"
            className="form-control"
            rows="20"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            style={{ resize: "vertical" }}
          ></textarea>
        </div>

        {/* Preview */}
        <div className="col-md-6">
          <label htmlFor="preview" className="form-label">Vista previa</label>
          <div
            id="preview"
            className="border p-3 rounded bg-white"
            style={{ minHeight: "400px", overflowY: "auto" }}
            dangerouslySetInnerHTML={{ __html: marked(markdown, { breaks: true }) }}
          ></div>
        </div>
      </div>
    </div>
  );
}
