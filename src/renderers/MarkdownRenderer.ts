import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
    renderHeader(level: number, text: string): string {
        return '#'.repeat(level) + " " + text + "\n\n";
    }

    renderParagraph(text: string): string {
        return text + "\n\n";
    }

    renderList(items: string[]): string {
        return items.map(item => `- ${item}`).join("\n") + "\n\n";
    }

    protected wrapContent(content: string): string {
        return content.replace(/\n\n$/, "\n");
    }
}
