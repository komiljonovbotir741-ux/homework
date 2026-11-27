export declare const Roles: {
    readonly SUPERADMIN: "SUPERADMIN";
    readonly ADMIN: "ADMIN";
    readonly TEACHER: "TEACHER";
    readonly STUDENT: "STUDENT";
};
export type Roles = (typeof Roles)[keyof typeof Roles];
