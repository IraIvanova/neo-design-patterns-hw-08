import {DocRenderer} from "../interfaces/DocRenderer";
import {BaseNode} from "./BaseNode";
import {NodeDetails} from "../interfaces/RenderContext";

export class List extends BaseNode {
    constructor(private items: string[], protected renderer: DocRenderer) {
        super(renderer);
    }

    renderContent(): string {
        return this.renderer.renderList(this.items);
    }

    protected getContext(): NodeDetails {
        return {
            type: 'List',
            items: this.items,
            description: `${this.items.length} items`,
        };
    }
}
