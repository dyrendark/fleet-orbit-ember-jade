import { createServerFn } from "@tanstack/react-start";
import type { ClergyPerson, Contacts } from "./types";

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  const { loadHome } = await import("./repo.server");
  return loadHome();
});

export const getServices = createServerFn({ method: "GET" }).handler(async () => {
  const { loadServices } = await import("./repo.server");
  return loadServices();
});

export const getNews = createServerFn({ method: "GET" }).handler(async () => {
  const { loadNews } = await import("./repo.server");
  return loadNews();
});

export const getNewsItem = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    const { loadNewsItem } = await import("./repo.server");
    return loadNewsItem(data);
  });

export const getGallery = createServerFn({ method: "GET" }).handler(async () => {
  const { loadGallery } = await import("./repo.server");
  return loadGallery();
});

export const getContent = createServerFn({ method: "GET" }).handler(async () => {
  const { loadContent } = await import("./repo.server");
  return loadContent();
});

export const loginAdmin = createServerFn({ method: "POST" })
  .validator((password: string) => password)
  .handler(async ({ data }) => {
    const { login } = await import("./repo.server");
    return login(data);
  });

export const logoutAdmin = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data }) => {
    const { logout } = await import("./repo.server");
    await logout(data);
    return { ok: true };
  });

type ServiceInput = {
  date: string;
  time: string;
  title: string;
  saints?: string;
  clergy?: string;
  notes?: string;
};

export const saveSchedule = createServerFn({ method: "POST" })
  .validator((input: { token: string; services: ServiceInput[]; month: string }) => input)
  .handler(async ({ data }) => {
    const { replaceServices } = await import("./repo.server");
    const count = await replaceServices(data.token, data.services, "month", data.month);
    return { count };
  });

export const uploadSchedule = createServerFn({ method: "POST" })
  .validator((input: { token: string; fileBase64: string }) => input)
  .handler(async ({ data }) => {
    const { importExcel } = await import("./repo.server");
    return importExcel(data.token, data.fileBase64);
  });

export const saveNewsItem = createServerFn({ method: "POST" })
  .validator(
    (input: {
      token: string;
      id?: string;
      title: string;
      date: string;
      excerpt: string;
      body: string;
      cover: string;
    }) => input,
  )
  .handler(async ({ data }) => {
    const { saveNews } = await import("./repo.server");
    const { token, ...rest } = data;
    await saveNews(token, rest);
    return { ok: true };
  });

export const removeNews = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: string }) => input)
  .handler(async ({ data }) => {
    const { deleteNews } = await import("./repo.server");
    await deleteNews(data.token, data.id);
    return { ok: true };
  });

export const saveSiteTexts = createServerFn({ method: "POST" })
  .validator(
    (input: {
      token: string;
      greetingTitle: string;
      greeting: string;
      historyLead: string;
      history: string;
      shrines: string;
      clergy: ClergyPerson[];
    }) => input,
  )
  .handler(async ({ data }) => {
    const { saveTexts } = await import("./repo.server");
    const { token, ...rest } = data;
    await saveTexts(token, rest);
    return { ok: true };
  });

export const saveSiteContacts = createServerFn({ method: "POST" })
  .validator((input: { token: string; contacts: Contacts }) => input)
  .handler(async ({ data }) => {
    const { saveContacts } = await import("./repo.server");
    await saveContacts(data.token, data.contacts);
    return { ok: true };
  });

export const addGalleryPhoto = createServerFn({ method: "POST" })
  .validator((input: { token: string; src: string; caption: string; credit: string }) => input)
  .handler(async ({ data }) => {
    const { addPhoto } = await import("./repo.server");
    await addPhoto(data.token, data);
    return { ok: true };
  });

export const removeGalleryPhoto = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: string }) => input)
  .handler(async ({ data }) => {
    const { deletePhoto } = await import("./repo.server");
    await deletePhoto(data.token, data.id);
    return { ok: true };
  });

export const updatePassword = createServerFn({ method: "POST" })
  .validator((input: { token: string; current: string; next: string }) => input)
  .handler(async ({ data }) => {
    const { changePassword } = await import("./repo.server");
    await changePassword(data.token, data.current, data.next);
    return { ok: true };
  });
