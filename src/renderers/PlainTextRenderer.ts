import {BaseRenderer} from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
    renderHeader(level: number, text: string): string {
        const separator = '*'.repeat(level);
        return separator + text + separator + "\n\n";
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
