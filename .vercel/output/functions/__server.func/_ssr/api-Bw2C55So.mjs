import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-Bw2C55So.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getHome_createServerFn_handler = createServerRpc({
	id: "d9745863713109022ab5bd50494b7657f4fd97376472a533ce3cf2c114d2834e",
	name: "getHome",
	filename: "src/lib/church/api.ts"
}, (opts) => getHome.__executeServer(opts));
var getHome = createServerFn({ method: "GET" }).handler(getHome_createServerFn_handler, async () => {
	const { loadHome } = await import("./repo.server-C0KYDuwt.mjs");
	return loadHome();
});
var getServices_createServerFn_handler = createServerRpc({
	id: "3f21d5d3cfbd953e79687129ab51cc0f8f72a3782489d0e9e69508bccbeeff56",
	name: "getServices",
	filename: "src/lib/church/api.ts"
}, (opts) => getServices.__executeServer(opts));
var getServices = createServerFn({ method: "GET" }).handler(getServices_createServerFn_handler, async () => {
	const { loadServices } = await import("./repo.server-C0KYDuwt.mjs");
	return loadServices();
});
var getNews_createServerFn_handler = createServerRpc({
	id: "d42eeb59dad5213b1b15aa4789fb8e0e33c93394fd224359cfeb4e29c7367ea3",
	name: "getNews",
	filename: "src/lib/church/api.ts"
}, (opts) => getNews.__executeServer(opts));
var getNews = createServerFn({ method: "GET" }).handler(getNews_createServerFn_handler, async () => {
	const { loadNews } = await import("./repo.server-C0KYDuwt.mjs");
	return loadNews();
});
var getNewsItem_createServerFn_handler = createServerRpc({
	id: "89f40c0c6fc23d4bec88969049f4b968e4235d9ac08b7092fa27166490686d66",
	name: "getNewsItem",
	filename: "src/lib/church/api.ts"
}, (opts) => getNewsItem.__executeServer(opts));
var getNewsItem = createServerFn({ method: "GET" }).validator((slug) => slug).handler(getNewsItem_createServerFn_handler, async ({ data }) => {
	const { loadNewsItem } = await import("./repo.server-C0KYDuwt.mjs");
	return loadNewsItem(data);
});
var getGallery_createServerFn_handler = createServerRpc({
	id: "933907d304f4586996f0e7bf2244b0da1e098f90a47afaaaaedabf7fb895c273",
	name: "getGallery",
	filename: "src/lib/church/api.ts"
}, (opts) => getGallery.__executeServer(opts));
var getGallery = createServerFn({ method: "GET" }).handler(getGallery_createServerFn_handler, async () => {
	const { loadGallery } = await import("./repo.server-C0KYDuwt.mjs");
	return loadGallery();
});
var getContent_createServerFn_handler = createServerRpc({
	id: "06c9832b2216aeb12a49b5ff85cf87d109d3c9b5f7dfc7428e8aa0e750b6c2b0",
	name: "getContent",
	filename: "src/lib/church/api.ts"
}, (opts) => getContent.__executeServer(opts));
var getContent = createServerFn({ method: "GET" }).handler(getContent_createServerFn_handler, async () => {
	const { loadContent } = await import("./repo.server-C0KYDuwt.mjs");
	return loadContent();
});
var loginAdmin_createServerFn_handler = createServerRpc({
	id: "b516e04d73922616ac8fecda11d80da41ef151b18214cffc6d9b5728fc0756db",
	name: "loginAdmin",
	filename: "src/lib/church/api.ts"
}, (opts) => loginAdmin.__executeServer(opts));
var loginAdmin = createServerFn({ method: "POST" }).validator((password) => password).handler(loginAdmin_createServerFn_handler, async ({ data }) => {
	const { login } = await import("./repo.server-C0KYDuwt.mjs");
	return login(data);
});
var logoutAdmin_createServerFn_handler = createServerRpc({
	id: "0313cdb33a05d899fe75d615cf3543ee93470a243944b4f0861ac0a8ef1c8ec5",
	name: "logoutAdmin",
	filename: "src/lib/church/api.ts"
}, (opts) => logoutAdmin.__executeServer(opts));
var logoutAdmin = createServerFn({ method: "POST" }).validator((token) => token).handler(logoutAdmin_createServerFn_handler, async ({ data }) => {
	const { logout } = await import("./repo.server-C0KYDuwt.mjs");
	await logout(data);
	return { ok: true };
});
var saveSchedule_createServerFn_handler = createServerRpc({
	id: "f85dd8eaa370fd515f5869dad870304477ef373ad933219ca48f3525999a9594",
	name: "saveSchedule",
	filename: "src/lib/church/api.ts"
}, (opts) => saveSchedule.__executeServer(opts));
var saveSchedule = createServerFn({ method: "POST" }).validator((input) => input).handler(saveSchedule_createServerFn_handler, async ({ data }) => {
	const { replaceServices } = await import("./repo.server-C0KYDuwt.mjs");
	return { count: await replaceServices(data.token, data.services, "month", data.month) };
});
var uploadSchedule_createServerFn_handler = createServerRpc({
	id: "00e28238ff334babc493db3946fa729adab67d7e5410e6b292cd6ee47c81f394",
	name: "uploadSchedule",
	filename: "src/lib/church/api.ts"
}, (opts) => uploadSchedule.__executeServer(opts));
var uploadSchedule = createServerFn({ method: "POST" }).validator((input) => input).handler(uploadSchedule_createServerFn_handler, async ({ data }) => {
	const { importExcel } = await import("./repo.server-C0KYDuwt.mjs");
	return importExcel(data.token, data.fileBase64);
});
var saveNewsItem_createServerFn_handler = createServerRpc({
	id: "69a84c9aa5292d685e3f147112f53e954a197779220dfce91e28f49f0834e273",
	name: "saveNewsItem",
	filename: "src/lib/church/api.ts"
}, (opts) => saveNewsItem.__executeServer(opts));
var saveNewsItem = createServerFn({ method: "POST" }).validator((input) => input).handler(saveNewsItem_createServerFn_handler, async ({ data }) => {
	const { saveNews } = await import("./repo.server-C0KYDuwt.mjs");
	const { token, ...rest } = data;
	await saveNews(token, rest);
	return { ok: true };
});
var removeNews_createServerFn_handler = createServerRpc({
	id: "f53c15bfc43805a4c037c7ced62736181148eeba9e559a630674f488a62909f3",
	name: "removeNews",
	filename: "src/lib/church/api.ts"
}, (opts) => removeNews.__executeServer(opts));
var removeNews = createServerFn({ method: "POST" }).validator((input) => input).handler(removeNews_createServerFn_handler, async ({ data }) => {
	const { deleteNews } = await import("./repo.server-C0KYDuwt.mjs");
	await deleteNews(data.token, data.id);
	return { ok: true };
});
var saveSiteTexts_createServerFn_handler = createServerRpc({
	id: "4ae379972b9bd6b857d13658bcf468e1d40bbae46e670bf65064fd5875e3a379",
	name: "saveSiteTexts",
	filename: "src/lib/church/api.ts"
}, (opts) => saveSiteTexts.__executeServer(opts));
var saveSiteTexts = createServerFn({ method: "POST" }).validator((input) => input).handler(saveSiteTexts_createServerFn_handler, async ({ data }) => {
	const { saveTexts } = await import("./repo.server-C0KYDuwt.mjs");
	const { token, ...rest } = data;
	await saveTexts(token, rest);
	return { ok: true };
});
var saveSiteContacts_createServerFn_handler = createServerRpc({
	id: "a9beeced29b9d8ebf8eb6aa5ab849ba5c143dff155ce628fbb94e7ed6aeb135f",
	name: "saveSiteContacts",
	filename: "src/lib/church/api.ts"
}, (opts) => saveSiteContacts.__executeServer(opts));
var saveSiteContacts = createServerFn({ method: "POST" }).validator((input) => input).handler(saveSiteContacts_createServerFn_handler, async ({ data }) => {
	const { saveContacts } = await import("./repo.server-C0KYDuwt.mjs");
	await saveContacts(data.token, data.contacts);
	return { ok: true };
});
var addGalleryPhoto_createServerFn_handler = createServerRpc({
	id: "e5f072c4536124f55a355c2bd139c1ae19fe84e645e398d3bcf3ec25fd66a5a8",
	name: "addGalleryPhoto",
	filename: "src/lib/church/api.ts"
}, (opts) => addGalleryPhoto.__executeServer(opts));
var addGalleryPhoto = createServerFn({ method: "POST" }).validator((input) => input).handler(addGalleryPhoto_createServerFn_handler, async ({ data }) => {
	const { addPhoto } = await import("./repo.server-C0KYDuwt.mjs");
	await addPhoto(data.token, data);
	return { ok: true };
});
var removeGalleryPhoto_createServerFn_handler = createServerRpc({
	id: "a76e5f97d418bf554fac0eae36ea21c8dd2ebdb3c1f4a7f76821159f795576db",
	name: "removeGalleryPhoto",
	filename: "src/lib/church/api.ts"
}, (opts) => removeGalleryPhoto.__executeServer(opts));
var removeGalleryPhoto = createServerFn({ method: "POST" }).validator((input) => input).handler(removeGalleryPhoto_createServerFn_handler, async ({ data }) => {
	const { deletePhoto } = await import("./repo.server-C0KYDuwt.mjs");
	await deletePhoto(data.token, data.id);
	return { ok: true };
});
var updatePassword_createServerFn_handler = createServerRpc({
	id: "ea6acb8a7bde840489bd7f530d6297bb5283bac962dfd38cc0c27b2cbceb1c2f",
	name: "updatePassword",
	filename: "src/lib/church/api.ts"
}, (opts) => updatePassword.__executeServer(opts));
var updatePassword = createServerFn({ method: "POST" }).validator((input) => input).handler(updatePassword_createServerFn_handler, async ({ data }) => {
	const { changePassword } = await import("./repo.server-C0KYDuwt.mjs");
	await changePassword(data.token, data.current, data.next);
	return { ok: true };
});
//#endregion
export { addGalleryPhoto_createServerFn_handler, getContent_createServerFn_handler, getGallery_createServerFn_handler, getHome_createServerFn_handler, getNewsItem_createServerFn_handler, getNews_createServerFn_handler, getServices_createServerFn_handler, loginAdmin_createServerFn_handler, logoutAdmin_createServerFn_handler, removeGalleryPhoto_createServerFn_handler, removeNews_createServerFn_handler, saveNewsItem_createServerFn_handler, saveSchedule_createServerFn_handler, saveSiteContacts_createServerFn_handler, saveSiteTexts_createServerFn_handler, updatePassword_createServerFn_handler, uploadSchedule_createServerFn_handler };
