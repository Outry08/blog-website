export type TagColor = "red" | "green" | "yellow" | "blue" | "black" | "white" | "grey";

export interface Article {
	articleID: number,
	imageURL?: string,
	topic: string,
	type: ArticleType,
	headline: string,
	datePublished: Date | null,
	author: string,
	createdAt: Date,
	updatedAt: Date,
};

export interface ArticleType {
	name: string,
	tagColor: TagColor,
};

interface ContentCell {
	val1: string,
	val2?: string,
};

export interface ArticleContent {
	contentType: number,
	cells: ContentCell[],
};

export interface ArticlePage {
	info: Article,
	contents: ArticleContent[],
};
