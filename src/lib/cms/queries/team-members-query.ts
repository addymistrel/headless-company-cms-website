import { defineQuery } from 'next-sanity';

export const TEAM_MEMBERS_QUERY = defineQuery(`
  *[_type == "teamMember" && defined(name)] | order(coalesce(order, 9999) asc, name asc) {
    "id": _id,
    name,
    designation,
    bio,
    expertise,
    photo
  }
`);

export const TEAM_MEMBER_QUERY = defineQuery(`
  *[_type == "teamMember" && _id == $id && defined(name)][0] {
    "id": _id,
    name,
    designation,
    bio,
    expertise,
    photo
  }
`);
