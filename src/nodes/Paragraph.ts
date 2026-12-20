import {DocRenderer} from "../interfaces/DocRenderer";
import {BaseNode} from "./BaseNode";
import {NodeDetails} from "../interfaces/RenderContext";

export class Paragraph extends BaseNode {
    constructor(private text: string, protected renderer: DocRenderer) {
        super(renderer);
    }

    renderContent(): string {
        return this.renderer.renderParagraph(this.text);
    }

    protected getContext(): NodeDetails {
        return {
            type: "Paragraph",
            description: `${this.text.length} chars`,
        };
    }


}
