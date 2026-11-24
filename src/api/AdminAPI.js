// Static replacement for the original REST client.
// Method names and return shapes match what the pages expect; data comes from the in-memory mock store.
import {
  asset,
  blobUrl,
  clone,
  createCollection,
  firstFile,
  parseForm,
  sameId,
  wait,
} from "./mockStore";
import * as seed from "./mockData";

const db = {
  cms: createCollection(seed.leadership),
  users: createCollection(seed.users),
  banners: createCollection(seed.heroBanners),
  news: createCollection(seed.news),
  policies: createCollection(seed.policies),
  tenders: createCollection(seed.tenders),
  contacts: createCollection(seed.contacts),
  dic: createCollection(seed.dic),
  whos: createCollection(seed.whos),
  menus: createCollection(seed.menus),
  gallery: createCollection(seed.galleryItems),
  parks: createCollection(seed.industrialParks),
  odop: createCollection(seed.odop),
};

let nextParkImageId = 1000;

const toRole = (roleId) => seed.roles.find((r) => r.roleId === Number(roleId)) || null;

const buildMenuTree = (rows, parentId = null) =>
  rows
    .filter((row) => (row.parentId ?? null) === parentId)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
    .map((row) => ({ ...row, children: buildMenuTree(rows, row.id) }));

const adminAPI = {
  // ---------------------------------------------------------------- overview
  getOverviewStats: () => wait(clone(seed.overviewStats)),

  // ---------------------------------------------------------------- lookups
  getAllDistricts: () => wait(clone(seed.districts)),
  getRoles: () => wait(clone(seed.roles)),

  // ---------------------------------------------------------------- users
  getAllUsers: () => wait({ data: db.users.all() }),
  createUser: (payload) =>
    wait({
      data: db.users.add({
        ...payload,
        role: toRole(payload.roleId),
      }),
    }),
  updateUser: (payload) => {
    const existing = db.users.all().find((u) => u.email === payload.email);
    if (existing) {
      db.users.update(existing.id, { ...payload, role: toRole(payload.roleId) });
    }
    return wait({ data: true });
  },
  deleteUser: (email) => {
    const existing = db.users.all().find((u) => u.email === email);
    if (existing) db.users.remove(existing.id);
    return wait(true);
  },

  // ---------------------------------------------------------------- audit log
  getApplicationLogs: (applicationId) => {
    const term = String(applicationId || "").trim().toLowerCase();
    const apps = seed.auditApplications.filter((app) =>
      term ? app.applicationId.toLowerCase().includes(term) : true
    );
    return wait({ data: clone(apps) });
  },

  // ---------------------------------------------------------------- CMS content (leadership)
  getCmsContent: () => wait(db.cms.all()),
  addCmsContent: (form) => {
    const { fields, files } = parseForm(form);
    const image = firstFile(files, "image");
    return wait(db.cms.add({ ...fields, imageUrl: blobUrl(image) || asset("leader-1.svg") }));
  },
  updateCmsContent: (id, form) => {
    const { fields, files } = parseForm(form);
    const image = firstFile(files, "image");
    const patch = { ...fields };
    if (image) patch.imageUrl = blobUrl(image);
    return wait(db.cms.update(id, patch));
  },
  updateCmsContentStatus: (id, status) => wait(db.cms.update(id, { status })),
  deleteCmsContent: (id) => wait(db.cms.remove(id)),

  // ---------------------------------------------------------------- hero banner
  getHeroBanners: () => wait(db.banners.all()),
  saveHeroBanner: (form) => {
    const { fields, files } = parseForm(form);
    const file = firstFile(files, "file");
    return wait(db.banners.add({ ...fields, imageUrl: blobUrl(file) || asset("banner-1.svg") }));
  },
  updateHeroBanner: (id, form) => {
    const { fields, files } = parseForm(form);
    const file = firstFile(files, "file");
    const patch = { ...fields };
    delete patch.id;
    if (file) patch.imageUrl = blobUrl(file);
    return wait(db.banners.update(id, patch));
  },
  deleteHeroBanner: (id) => wait(db.banners.remove(id)),

  // ---------------------------------------------------------------- news / announcements
  getNews: () => wait({ data: db.news.all() }),
  addNews: (form) => {
    const { fields, files } = parseForm(form);
    return wait(db.news.add({ ...fields, documentUrl: blobUrl(firstFile(files, "file")) || asset("sample-document.pdf") }));
  },
  updateNews: (id, form) => {
    const { fields, files } = parseForm(form);
    const file = firstFile(files, "file");
    const patch = { ...fields };
    if (file) patch.documentUrl = blobUrl(file);
    return wait(db.news.update(id, patch));
  },
  deleteNews: (id) => wait(db.news.remove(id)),

  // ---------------------------------------------------------------- policies
  getPolicies: () => wait({ data: db.policies.all() }),
  addPolicy: (form, params) => {
    const { files } = parseForm(form);
    return wait(db.policies.add({ ...params, documentUrl: blobUrl(firstFile(files, "file")) || asset("sample-document.pdf") }));
  },
  updatePolicy: (id, form, params) => {
    const { files } = parseForm(form);
    const file = firstFile(files, "file");
    return wait(db.policies.update(id, file ? { ...params, documentUrl: blobUrl(file) } : params));
  },
  updatePolicyStatus: (id, status) => wait(db.policies.update(id, { status })),
  deletePolicy: (id) => wait(db.policies.remove(id)),

  // ---------------------------------------------------------------- tenders
  getTenders: () => wait({ data: db.tenders.all() }),
  addTender: (form, fields) => {
    const { files } = parseForm(form);
    return wait(db.tenders.add({ ...fields, documentUrl: blobUrl(firstFile(files, "file")) || asset("sample-document.pdf") }));
  },
  updateTender: (id, form, fields) => {
    const { files } = parseForm(form);
    const file = firstFile(files, "file");
    return wait(db.tenders.update(id, file ? { ...fields, documentUrl: blobUrl(file) } : fields));
  },
  updateTenderStatus: (id, status) => wait(db.tenders.update(id, { status })),
  deleteTender: (id) => wait(db.tenders.remove(id)),

  // ---------------------------------------------------------------- contacts
  getAllContacts: () => wait({ data: db.contacts.all() }),
  createContact: (data) => wait(db.contacts.add(data)),
  updateContact: (id, data) => wait(db.contacts.update(id, data)),
  deleteContact: (id) => wait(db.contacts.remove(id)),

  // ---------------------------------------------------------------- DIC details
  getDic: () => wait({ data: db.dic.all() }),
  addDic: (params) => wait(db.dic.add(params)),
  updateDic: (id, params) => wait(db.dic.update(id, params)),
  deleteDic: (id) => wait(db.dic.remove(id)),

  // ---------------------------------------------------------------- Who's who
  getWho: () => wait({ data: db.whos.all() }),
  addWho: (params) => wait(db.whos.add({ type: "WHO", ...params })),
  updateWho: (id, params) => wait(db.whos.update(id, params)),
  deleteWho: (id) => wait(db.whos.remove(id)),

  // ---------------------------------------------------------------- menu
  fetchMenus: () => wait(buildMenuTree(db.menus.all())),
  addMenu: (payload) => wait(db.menus.add(payload)),
  updateMenu: (id, payload) => wait(db.menus.update(id, payload)),
  deleteMenu: (id) => {
    // remove the menu and every descendant
    const rows = db.menus.all();
    const doomed = new Set([Number(id)]);
    let grew = true;
    while (grew) {
      grew = false;
      rows.forEach((row) => {
        if (row.parentId != null && doomed.has(Number(row.parentId)) && !doomed.has(row.id)) {
          doomed.add(row.id);
          grew = true;
        }
      });
    }
    doomed.forEach((menuId) => db.menus.remove(menuId));
    return wait(true);
  },
  uploadDocument: (form) => {
    const { files } = parseForm(form);
    return wait({ fileUrl: blobUrl(firstFile(files, "file")) || asset("sample-document.pdf") });
  },

  // ---------------------------------------------------------------- gallery
  getGalleryImages: () => wait(db.gallery.all()),
  uploadGallery: (form) => {
    const { fields, files } = parseForm(form);
    return wait(db.gallery.add({ ...fields, fileUrl: blobUrl(firstFile(files, "file")) || asset("gallery-1.svg") }));
  },
  updateGallery: (id, form) => {
    const { fields, files } = parseForm(form);
    const file = firstFile(files, "file");
    return wait(db.gallery.update(id, file ? { ...fields, fileUrl: blobUrl(file) } : fields));
  },
  deleteGallery: (id) => wait(db.gallery.remove(id)),

  // ---------------------------------------------------------------- industrial parks
  getIndustrialParks: () => wait({ data: db.parks.all() }),
  addIndustrialPark: (form) => {
    const { fields, files } = parseForm(form);
    const images = (files.images || []).map((file) => ({ id: nextParkImageId++, imageUrl: blobUrl(file) }));
    return wait(db.parks.add({ ...fields, districtName: fields.district, images }));
  },
  updateIndustrialPark: (id, form) => {
    const { fields, files } = parseForm(form);
    const current = db.parks.get(id);
    const added = (files.newImages || []).map((file) => ({ id: nextParkImageId++, imageUrl: blobUrl(file) }));
    return wait(
      db.parks.update(id, {
        ...fields,
        districtName: fields.district,
        images: [...(current?.images || []), ...added],
      })
    );
  },
  deleteIndustrialPark: (id) => wait(db.parks.remove(id)),
  updateIndustrialParkImage: (imageId, form) => {
    const { files } = parseForm(form);
    const file = firstFile(files, "image");
    db.parks.all().forEach((park) => {
      if (park.images.some((img) => sameId(img.id, imageId))) {
        db.parks.update(park.id, {
          images: park.images.map((img) =>
            sameId(img.id, imageId) && file ? { ...img, imageUrl: blobUrl(file) } : img
          ),
        });
      }
    });
    return wait(true);
  },
  deleteIndustrialParkImage: (imageId) => {
    db.parks.all().forEach((park) => {
      if (park.images.some((img) => sameId(img.id, imageId))) {
        db.parks.update(park.id, { images: park.images.filter((img) => !sameId(img.id, imageId)) });
      }
    });
    return wait(true);
  },

  // ---------------------------------------------------------------- ODOP
  getOdopDetails: () => wait({ data: db.odop.all() }),
  addOdopDetail: (form) => {
    const { fields, files } = parseForm(form);
    delete fields.file;
    return wait(db.odop.add({ ...fields, productImage: blobUrl(firstFile(files, "file")) || asset("product-1.svg") }));
  },
  updateOdopDetail: (id, form) => {
    const { fields, files } = parseForm(form);
    const file = firstFile(files, "file");
    const patch = { ...fields };
    if (file) patch.productImage = blobUrl(file);
    return wait(db.odop.update(id, patch));
  },
  deleteOdopDetail: (id) => wait(db.odop.remove(id)),
};

export default adminAPI;
