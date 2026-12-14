import content from "../data/validation-compliance.json";

export const { groups: validationGroups, capabilities: validationCapabilities } = content;
export type ValidationGroup = (typeof validationGroups)[number];
export type ValidationCapability = (typeof validationCapabilities)[number];

export function getValidationGroup(id: string) {
  return validationGroups.find((group) => group.id === id);
}

export function validationCapabilityPath({ group, slug }: ValidationCapability) {
  return `/services/${group}/${slug}`;
}
