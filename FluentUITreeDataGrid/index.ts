import { createElement } from "react";
import { createRoot, Root } from "react-dom/client";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { DataGridComponent } from "./components/DataGridComponent";
import { ExpandedRowContent } from "./components/ExpandedRowContent";
import type { IInputs, IOutputs } from "./generated/ManifestTypes";

export class FluentUITreeDataGrid implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private container!: HTMLDivElement;
  private root?: Root;

  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    this.container = container;
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    if (!this.root) {
      this.root = createRoot(this.container);
    }

    this.root.render(
      createElement(
        FluentProvider,
        { theme: webLightTheme },
        createElement(DataGridComponent, {
          context,
          renderExpandedRow: ExpandedRowContent
        })
      )
    );
  }

  public getOutputs(): IOutputs {
    return {};
  }

  public destroy(): void {
    this.root?.unmount();
  }
}
/// <reference path="./generated/ManifestTypes.d.ts" />
