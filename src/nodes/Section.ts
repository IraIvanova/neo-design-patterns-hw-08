import {DocNode} from "../interfaces/DocNode";
import {DocRenderer} from "../interfaces/DocRenderer";
import {BaseNode} from "./BaseNode";
import {NodeDetails} from "../interfaces/RenderContext";

export class Section extends BaseNode {
    constructor(
        private title: string,
        protected renderer: DocRenderer,
        private children: DocNode[] = [],
        private level: number = 1
    ) {
        super(renderer);
    }

    add(child: DocNode): void {
        this.children.push(child);
    }

    renderContent(): string {
        const header = this.renderer.renderHeader(this.level, this.title);
        const content = this.children.map(child => child.render()).join("");

        return header + content;
    }

    protected getContext(): NodeDetails {
        return {
            type: 'Section',
            description: `"${this.title}", level ${this.level}`,
            level: this.level
        };
    }
}
