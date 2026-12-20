import {RenderEventPublisher} from "../RenderEventPublisher";
import {DocRenderer} from "../interfaces/DocRenderer";

export abstract class BaseRenderer implements DocRenderer {
    abstract renderHeader(level: number, text: string): string;
    abstract renderParagraph(text: string): string;
    abstract renderList(items: string[]): string;

    wrapDocument(content: string): string {
        const result = this.wrapContent(content);
        RenderEventPublisher.notify({ event: 'renderComplete' });

        return result;
    }

    protected abstract wrapContent(content: string): string;

    protected escape(text: string): string {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };
} 