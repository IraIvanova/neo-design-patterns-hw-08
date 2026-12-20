import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class PerformanceSubscriber implements RenderEventSubscriber {
    private lastRenderTime = 0;

    update(context: RenderContext): void {
        if (context.event === 'nodeRendered') {
            this.lastRenderTime = context.renderTime ?? 0;
            return;
        }

        console.log(`[Performance] Total render time: ${this.lastRenderTime.toFixed(3)}ms`);
        this.lastRenderTime = 0;
    }
}
