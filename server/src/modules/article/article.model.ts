import { env } from "cloudflare:workers";
import { Article, ArticleContent, ArticlePage, CellType, TagColor } from "../../types/article.js";

interface GetArticleResult {
	articleID: number,
	imageURL?: string,
	topic: string,
	typeName: string,
	typeColor: TagColor,
	headline: string,
	datePublished?: string,
	author: string,
	createdAt: string,
	updatedAt: string,
};

interface GetArticleContentResult {
	contentType: number,
	contentIndex: number,
	cellIndex: number,
	cellType: CellType,
	val1: string,
	val2?: string,
};

const baseArticleQuery = `
SELECT
	a.articleID,
	a.imageURL,
	t.name AS topic,
	at.name as typeName,
	at.tagColor AS typeColor,
	a.headline,
	a.datePublished,
	u.name,
	a.createdAt,
	a.updatedAt
FROM Articles a
LEFT JOIN Topics t
	ON a.topicID = t.topicID
LEFT JOIN ArticleTypes at
	ON a.typeID = at.typeID
LEFT JOIN Users u
	ON a.authorID = u.userID
`;

const baseArticlePageQuery = `
SELECT
	c.typeID AS contentType,
	ac.contentIndex,
	cc.cellIndex,
	cc.cellType,
	cc.val1,
	cc.val2
FROM Articles a
LEFT JOIN ArticleContents ac
	ON a.articleID = ac.articleID
LEFT JOIN ContentCells cc
	ON ac.contentID = cc.contentID
LEFT JOIN Contents c
	ON ac.contentID = c.contentID
`;

class ArticleModel {

	public constructor() {
		(() => {})();
	}

	public getArticle = async (articleID: number) => {
		const { results } = await env.blog_db.prepare(`
			${baseArticleQuery}
			WHERE a.articleID = ?
		`).bind(articleID).run<GetArticleResult>();

		if (!results || !results.length) return null;

		return this.toArticle(results[0]);
	};

	public getArticles = async (top: number = 20) => {
		const { results } = await env.blog_db.prepare(`
			${baseArticleQuery}
			ORDER BY a.datePublished DESC
			LIMIT ?
		`).bind(top).run<GetArticleResult>();

		return results.map(r => this.toArticle(r));
	};

	public getArticlePage = async (articleID: number) => {
		const article = await this.getArticle(articleID);

		if (!article) return null;
		
		const { results } = await env.blog_db.prepare(`
			${baseArticlePageQuery}
			WHERE a.articleID = ?
			ORDER BY ac.contentIndex, cc.cellIndex
		`).bind(articleID).run<GetArticleContentResult>();

		if (!results || !results.length) return null;
		
		const contents = this.toArticleContents(results);

		const page: ArticlePage = {
			info: article,
			contents: contents,
		};

		return page;
	};

	private toArticle = (result: GetArticleResult): Article => {
		const article: Article = {
			articleID: result.articleID,
			imageURL: result.imageURL,
			topic: result.topic,
			type: {
				name: result.typeName,
				tagColor: result.typeColor,
			},
			headline: result.headline,
			datePublished: result.datePublished ? new Date(result.datePublished) : null,
			author: result.author,
			createdAt: new Date(result.createdAt),
			updatedAt: new Date(result.updatedAt),
		};

		return article;
	};

	private toArticleContents = (result: GetArticleContentResult[]): ArticleContent[] => {
		const contents: ArticleContent[] = [];
		
		// Assumes result is already sorted by contentIndex then cellIndex
		for (const r of result) {
			if (r.contentType == null) {
				continue;
			}
			
			const i = r.contentIndex
			if (i == contents.length) {
				contents.push({
					contentType: r.contentType,
					cells: [],
				});
			}

			const cells = contents[i].cells;
			if (r.cellIndex == cells.length) {
				cells.push({
					cellType: r.cellType,
					val1: r.val1,
					val2: r.val2,
				});
			}
		}

		return contents;
	}

}

export default ArticleModel;
