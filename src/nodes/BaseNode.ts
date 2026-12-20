import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { NodeDetails } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export abstract class BaseNode implements DocNode {
  protected constructor(protected renderer: DocRenderer) {}

  render(): string {
    const start = performance.now();
    const content = this.renderContent();
    const renderTime = performance.now() - start;

    RenderEventPublisher.notify({
      ...this.getContext(),
      event: 'nodeRendered',
      content,
      renderTime,
    });

    return content;
  }

  protected abstract renderContent(): string;

  protected abstract getContext(): NodeDetails;
}
