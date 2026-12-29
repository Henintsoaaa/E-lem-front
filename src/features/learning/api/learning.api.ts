import { apiRequest } from "@/shared/lib/api-client";

export type LocalizedText = Record<string, string>;

export type BadgeSummary = {
  id: string;
  code: string;
  titleI18n: LocalizedText;
  descriptionI18n: LocalizedText | null;
  imageKey: string | null;
};

export type BadgeDetail = BadgeSummary & {
  modules: Array<{
    id: string;
    order: number;
    titleI18n: LocalizedText;
    keyMessageI18n: LocalizedText | null;
    completedAt: string | null;
  }>;
};

export type EnrollmentSummary = {
  id: string;
  enrolledAt: string;
  progressPct: number;
  badgeAwardedAt: string | null;
  badge: {
    id: string;
    code: string;
    titleI18n: LocalizedText;
  };
};

export type EnrollmentCreated = {
  id: string;
  enrolledAt: string;
  progressPct: number;
  badgeAwardedAt: string | null;
};

export type ActivitySummary = {
  id: string;
  order: number;
  type: string;
  titleI18n: LocalizedText;
  durationMinutes: number | null;
  mandatory: boolean;
};

export type LearningModuleDetail = {
  id: string;
  badgeId: string;
  order: number;
  titleI18n: LocalizedText;
  keyMessageI18n: LocalizedText | null;
  completedAt: string | null;
  activities: ActivitySummary[];
};

export type ModuleCompletion = {
  moduleId: string;
  completedAt: string;
  progressPct: number;
};

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export type ActivityDetail = {
  id: string;
  moduleId: string;
  order: number;
  type: string;
  titleI18n: LocalizedText;
  objectiveI18n: LocalizedText | null;
  instructionI18n: LocalizedText | null;
  durationMinutes: number | null;
  mandatory: boolean;
  proofType: string;
  privateResponse: boolean;
  configuration: JsonValue | null;
  questions: Array<{
    id: string;
    type: string;
    statementI18n: LocalizedText;
    order: number;
    choices: Array<{
      id: string;
      textI18n: LocalizedText;
      order: number;
    }>;
  }>;
  resources: Array<{
    id: string;
    type: string;
    language: string;
    fileKey: string | null;
    content: JsonValue | null;
    order: number;
  }>;
};

export const learningApi = {
  listBadges() {
    return apiRequest<BadgeSummary[]>("/badges");
  },
  badge(id: string) {
    return apiRequest<BadgeDetail>(`/badges/${encodeURIComponent(id)}`);
  },
  myEnrollments() {
    return apiRequest<EnrollmentSummary[]>("/enrollments/me");
  },
  enroll(badgeId: string) {
    return apiRequest<EnrollmentCreated>(
      `/badges/${encodeURIComponent(badgeId)}/enroll`,
      { method: "POST" },
    );
  },
  learningModule(id: string) {
    return apiRequest<LearningModuleDetail>(`/modules/${encodeURIComponent(id)}`);
  },
  completeModule(id: string) {
    return apiRequest<ModuleCompletion>(
      `/progress/modules/${encodeURIComponent(id)}/complete`,
      { method: "POST" },
    );
  },
  activity(id: string) {
    return apiRequest<ActivityDetail>(`/activities/${encodeURIComponent(id)}`);
  },
};

export function getFrenchText(
  text: LocalizedText | null | undefined,
): string {
  if (!text) return "";
  return text.fr ?? text.en ?? Object.values(text)[0] ?? "";
}
