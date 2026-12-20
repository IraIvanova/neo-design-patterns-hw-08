import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { NodeRenderContext, RenderContext } from "../interfaces/RenderContext";

export class SummaryCollector implements RenderEventSubscriber {
    private readonly counts = new Map<NodeRenderContext['type'], number>();

    update(context: RenderContext): void {
        if (context.event === 'renderComplete') {
            this.printSummary();
            this.counts.clear();

            return;
        }

        const { type } = context;
        const count = this.counts.get(type) ?? 0;
        this.counts.set(type, count + 1);
    }

    private printSummary(): void {
        const summary = Array.from(this.counts)
            .map(([type, count]) => `${count} ${type.toLowerCase()}${count === 1 ? '' : 's'}`)
            .join(', ');

        console.log(`[Summary] Rendered ${summary}`);
    }
}
