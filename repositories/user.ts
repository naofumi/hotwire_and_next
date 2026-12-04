import {databaseSleep} from "@/helpers/sleep";

export type User = {
  id: number
  name: string
  title: string
  email: string
  role: string
  password_digest: string
}

const users: User[] = [
  {
    id: 1,
    name: "山田 太郎",
    title: "フロントエンドエンジニア",
    email: "taro.yamada@example.com",
    role: "Member",
    password_digest: "dbfcfd0d87220f629339bd3adcf452d083fde3246625fb3a93e314f833e20d37"
  },
  {
    id: 2,
    name: "佐藤 花子",
    title: "デザイナー",
    email: "hanako.sato@example.com",
    role: "Member",
    password_digest: "4bdd0bbfe3f4c52cc2c8ff02f1fef29663dd9938f230304915805af1fa71e968"
  },
  {
    id: 3,
    name: "鈴木 一郎",
    title: "プロダクトマネージャー",
    email: "ichiro.suzuki@example.com",
    role: "Member",
    password_digest: "851ca7a5e2d4bce908ced2c566ce1ef6f1cc1921fcb4c270353cbc81f2e3b59c"
  },
  {
    id: 4,
    name: "田中 美咲",
    title: "バックエンドエンジニア",
    email: "misaki.tanaka@example.com",
    role: "Member",
    password_digest: "7bb3daccaf354e7e2f3471fc688c8b3d12d970f365816324c36c981bc3a99f25"
  },
  {
    id: 5,
    name: "高橋 健太",
    title: "IT管理者",
    email: "kenta.takahashi@example.com",
    role: "Admin",
    password_digest: "a724e9ff61764a77745f4f6ef4e50e1f758f436f3b4a1cf28cdaac97f1ffdfb9"
  },
  {
    id: 6,
    name: "山田 太郎",
    title: "フロントエンドエンジニア",
    email: "taro.yamada@example.com",
    role: "Member",
    password_digest: "7cae2668f61b05445b86b3319ab84cd5d3630f76d956f5096ef680468073c3d8"
  },
  {
    id: 7,
    name: "佐藤 花子",
    title: "デザイナー",
    email: "hanako.sato@example.com",
    role: "Member",
    password_digest: "53dd02b72c4e7463b448e5374abedc168dcd200ad7e1221fe92d440c545859c6"
  },
  {
    id: 8,
    name: "鈴木 一郎",
    title: "プロダクトマネージャー",
    email: "ichiro.suzuki@example.com",
    role: "Member",
    password_digest: "dff0b0e2a9a1f5eb91fee57eb6de7f7fef2ae871eb82cb34f7cd39b77c3da107"
  },
  {
    id: 9,
    name: "田中 美咲",
    title: "バックエンドエンジニア",
    email: "misaki.tanaka@example.com",
    role: "Member",
    password_digest: "a2bd21098ba5f97d152a97e89887e463f1d15d47fa0819151600dac4395b29b0"
  },
  {
    id: 10,
    name: "高橋 健太",
    title: "IT管理者",
    email: "kenta.takahashi@example.com",
    role: "Admin",
    password_digest: "a81c43c82465f2becf61da46f2108b893802cb3d2fb83ef70216ed41b5d873d7"
  },
]

export async function findUser(id: number): Promise<User> {
  await databaseSleep()
  const user = users.find((user) => user.id === id)
  if (!user) throw `no User found for ${id}`

  return user
}

export async function searchUsers(query: string): Promise<User[]> {
  const lowerCaseQuery = query.toLowerCase();
  await databaseSleep()
  return users.filter((user) => {
    return user.name.toLowerCase().includes(lowerCaseQuery)
  })
}

export async function allUsers(): Promise<User[]> {
  await databaseSleep()
  return users
}
