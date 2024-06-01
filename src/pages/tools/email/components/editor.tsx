// Import React dependencies.
import React, { PropsWithChildren, useState } from "react";
// Import the Slate editor factory.
import { createEditor } from "slate";

// Import the Slate components and React plugin.
import { Slate, Editable, withReact } from "slate-react";
// TypeScript users only add this code
import { BaseEditor, Descendant } from "slate";
import { ReactEditor } from "slate-react";

type CustomElement = { type: "paragraph"; children: CustomText[] };
type CustomText = { text: string };

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}

const initialValue = [
  {
    type: "paragraph" as const,
    children: [{ text: "A line of text in a paragraph." }],
  },
];

export const ReadOnlyRender = () => {
  return (
    // Add the editable component inside the context.
    <Editable readOnly />
  );
};

export const EditableRender = () => {
  return (
    // Add the editable component inside the context.
    <Editable />
  );
};

export const EditorProvider = (
  props: PropsWithChildren<{
    editor: BaseEditor & ReactEditor;
  }>
) => {
  return (
    // Add the editable component inside the context.
    <Slate editor={props.editor} initialValue={initialValue}>
      {props.children}
    </Slate>
  );
};
