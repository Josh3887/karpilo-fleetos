export type CommandAction = string;

export type CommandItem = {
  key: string;
  label: string;
  description?: string;
  actions?: CommandAction[];
};

export type CommandSection = {
  key: string;
  title: string;
  description?: string;
  commands: CommandItem[];
};
