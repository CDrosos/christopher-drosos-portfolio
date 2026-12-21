export type Website = {
  name: string;
  url: string;
  type: string[];
  isDead?: boolean;
  /** Optional local thumbnail under /public. Remote screenshots are not requested. */
  thumb?: string;
};
