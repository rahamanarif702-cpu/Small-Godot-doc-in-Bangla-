export interface GDScriptConcept {
  id: string;
  title: string;
  titleBangla: string;
  description: string;
  descriptionBangla: string;
  codeSnippet?: string;
  category: 'basics' | 'nodes' | 'signals' | 'math' | 'advanced' | 'mechanics' | 'physics' | 'ui' | 'audio' | 'networking' | 'shaders' | 'optimization';
}

export interface BuildingBlock {
  id: string;
  name: string;
  nameBangla: string;
  usage: string;
  usageBangla: string;
  possibilities: string;
  possibilitiesBangla: string;
  example: string;
}

export interface GuideSection {
  id: string;
  title: string;
  titleBangla: string;
  content: string;
  contentBangla: string;
  order: number;
}
