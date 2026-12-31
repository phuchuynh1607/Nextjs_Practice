import "server-only";

import { auth0 } from "@/lib/auth0";
import { db } from "@/lib/db";

export type UserRole = "BUYER" | "SELLER" | "ADMIN";

export interface CurrentUser {
  id: string;
  auth0Id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  role: UserRole;
  isBanned: boolean;
}

/* Lấy thông tin người dùng hiện tại từ Auth0 session và tự động đồng bộ
 * (tạo mới với role BUYER nếu chưa có) vào bảng `users` trong PostgreSQL.*/
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth0.getSession();
  const auth0Sub = session?.user?.sub;

  if (!auth0Sub) {
    return null;
  }

  const existing = await db.orm.public.User.where({ auth0Id: auth0Sub })
    .select("id", "auth0Id", "email", "name", "avatarUrl", "role", "isBanned")
    .first();

  if (existing) {
    return existing as CurrentUser;
  }

  const email = session.user.email ?? `${auth0Sub}@auth0.local`;
  const name = session.user.name ?? null;
  const avatarUrl = session.user.picture ?? null;

  const created = await db.orm.public.User.create({
    auth0Id: auth0Sub,
    email,
    name,
    avatarUrl,
    role: "BUYER",
  });

  return {
    id: created.id,
    auth0Id: created.auth0Id,
    email: created.email,
    name: created.name,
    avatarUrl: created.avatarUrl,
    role: created.role as UserRole,
    isBanned: created.isBanned,
  };
}

//Bắt buộc đã đăng nhập và tài khoản không bị khóa.

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHORIZED: Please sign in to continue.");
  }
  if (user.isBanned) {
    throw new Error("FORBIDDEN: Your account has been suspended.");
  }
  return user;
}

//Bắt buộc người dùng có một trong các quyền (BUYER / SELLER / ADMIN) được phép.

export async function requireRole(
  allowedRoles: UserRole[],
): Promise<CurrentUser> {
  const user = await requireUser();
  if (!allowedRoles.includes(user.role)) {
    throw new Error(
      "FORBIDDEN: You do not have permission to perform this action.",
    );
  }
  return user;
}
