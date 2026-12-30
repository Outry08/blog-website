import { TagColor } from "./tag";

export interface ArticleType {
	name: string,
	tagColor: TagColor,
}

export interface ArticleCardInfo {
	articleID: number;
	imageURL?: string;
	topic: string; //Franchise article is about
	type: ArticleType; //Type of article i.e. review, ranking, comparison, etc.
	headline: string;
	datePublished: Date | null;
};

type CellType = "text" | "image" | "number" | "header";

export interface ContentCell {
	cellType: CellType,
	val1: string,
	val2?: string,
};

export interface ArticleContent {
	contentType: number,
	cells: ContentCell[],
};

export interface ArticlePage {
	info: ArticleCardInfo,
	contents: ArticleContent[],
};
