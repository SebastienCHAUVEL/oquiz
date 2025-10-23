import { beforeEach, describe, it } from "node:test";
import { prisma, type Tag, type User } from "../models/index.ts";
import assert from "node:assert";
import { adminRequester, generateFakeUser } from "../../test/index.ts";

describe("tags.controller", () => {
  let author: User;

  beforeEach(async () => {
    // Il nous faut un utilisateur réellement sauvegardé dans la BDD afin de faire les requêtes de cette sauvegardé dans la BDD 
    author = await prisma.user.create({ data: generateFakeUser({ role: "author" }) });
  });

  describe("[GET] /api/tags", () => {
    it("should return all tags from the database", async () => {
      const databaseTags = await prisma.tag.createManyAndReturn({ data: [
        { name: "Tag 1", author_id: author.id },
        { name: "Tag 2", author_id: author.id },
      ]});
    
      const { data: tags } = await adminRequester.get("/tags");
    
      assert.equal(tags.length, databaseTags.length);
    });
    
    it("should return an empty array when there are no tags in the database", async () => {
      const { data: tags } = await adminRequester.get("/tags");
    
      assert.deepStrictEqual(tags, []);
    });
    
    describe("parameters: limit", () => {
      it("should return the limited number of tags", async () => {
        const databaseTags = await prisma.tag.createManyAndReturn({ data: [
          { name: "Tag 1", author_id: author.id },
          { name: "Tag 2", author_id: author.id },
          { name: "Tag 3", author_id: author.id },
        ]});
        const LIMIT = 2;
    
        const { data: tags } = await adminRequester.get(`/tags?limit=${LIMIT}`);
    
        assert.equal(tags.length, LIMIT);
        assert.deepStrictEqual(tags[0].name, databaseTags[0].name);
      });
    });
    
    describe("parameters: page", () => {
      it("should return the tags from page the requested page", async () => {
        await generateMultipleTags(25);
        const PAGE = 2;
    
        const { data: tags } = await adminRequester.get(`/tags?page=${PAGE}`);
    
        assert.equal(tags.length, 5); // 20 tags par page par défaut => 5 tags restant pour la page 2
      });
    });
    
    describe("parameters: author_id", () => {
      it("should only return the tags from the requested user", async () => {
        const AUTHOR_ID = 1;
        await prisma.user.create({ data: generateFakeUser({ id: AUTHOR_ID }) });
        await prisma.user.create({ data: generateFakeUser({ id: AUTHOR_ID + 1 }) });
        await prisma.tag.create({ data: { name: "Tag from user 1", author_id: AUTHOR_ID }});
        await prisma.tag.create({ data: { name: "Tag from user 2", author_id: AUTHOR_ID + 1 }});
    
        const { data: tags } = await adminRequester.get(`/tags?author_id=${AUTHOR_ID}`);
    
        assert.equal(tags.length, 1);
        assert.equal(tags[0].name, "Tag from user 1");
      });
    });
    
    describe("parameters: order", () => {
      it("should only tags in alphabetic order", async () => {
        await prisma.tag.create({ data: { name: "B", author_id: author.id }});
        await prisma.tag.create({ data: { name: "C", author_id: author.id }});
        await prisma.tag.create({ data: { name: "A", author_id: author.id }});
    
        const { data: tags } = await adminRequester.get(`/tags?order=name:asc`);
    
        const tagNames = tags.map((tag: any) => tag.name);
        assert.deepStrictEqual(tagNames, ["A", "B", "C"]);
      });
    });
    
    
    async function generateMultipleTags(N: number, tag?: Partial<Tag>) {
      const tags: Tag[] = [];
    
      for (let i = 1; i <= N; i++) {
        const iTag = await prisma.tag.create({ data: {
          name: `Tag n°${i}`,
          author_id: author.id,
          ...tag
        } });
        tags.push(iTag);
      }
    
      return tags;
    }
  });
});
