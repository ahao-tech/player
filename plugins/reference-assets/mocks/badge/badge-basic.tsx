import React from "react";
import {
  Badge,
  Collection,
} from "@player-ui/reference-assets-plugin-components";
import type { DSLFlow } from "@player-tools/dsl";

const view1 = (
  <Collection id="badge-view">
    <Collection.Values>
      <Badge id="badge-info" label="INFO" status="info" />
      <Badge id="badge-error" label="ERROR" status="error" />
    </Collection.Values>
  </Collection>
);

const flow: DSLFlow = {
  id: "badge-view",
  views: [view1],
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        state_type: "VIEW",
        ref: view1,
        transitions: {
          "*": "END_Done",
        },
      },
      END_Done: {
        state_type: "END",
        outcome: "DONE",
      },
    },
  },
};

export default flow;
