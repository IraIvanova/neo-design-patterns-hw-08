import {BaseRenderer} from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
    renderHeader(level: number, text: string): string {
        return `<h${level}>${this.escape(text)}</h${level}>\n\n`;
    }

    renderParagraph(text: string): string {
        return `<p>${this.escape(text)}</p>\n\n`;
    }

    renderList(items: string[]): string {
        const listItems = items
            .map(item => `<li>${this.escape(item)}</li>`)
            .join("\n");

        return `<ul>\n${this.indent(listItems)}\n</ul>\n\n`;
    }

    protected wrapContent(content: string): string {
        return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Document</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
        line-height: 1.6;
      }

      h2 {
        color: #2c3e50;
        margin-top: 2em;
      }

      ul {
        list-style-type: disc;
        padding-left: 2em;
      }
    </style>
  </head>
  <body>
${this.indent(content.trim(), 4)}
  </body>
</html>`;
    }

    private indent(content: string, spaces: number = 2): string {
        return content
            .split("\n")
            .map(line => line ? " ".repeat(spaces) + line : "")
            .join("\n");
    }
}
