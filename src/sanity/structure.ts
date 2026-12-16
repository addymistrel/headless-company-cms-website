import type { StructureResolver } from 'sanity/structure';

import { SINGLETON_TYPES, SINGLETONS } from './singletons';

export const structure: StructureResolver = (S) => {
  const singletonItems = SINGLETONS.map(({ type, title, icon }) =>
    S.listItem()
      .title(title)
      .id(type)
      .icon(icon)
      .child(S.document().schemaType(type).documentId(type).title(title)),
  );

  const collectionItems = S.documentTypeListItems().filter(
    (item) => !SINGLETON_TYPES.has(item.getId() ?? ''),
  );

  return S.list()
    .title('Content')
    .items([...singletonItems, S.divider(), ...collectionItems]);
};
