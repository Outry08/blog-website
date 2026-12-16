import { useEffect, useState } from "react";
import { fetchArticlePage } from "../services/article.service";
import { ArticlePage } from "../types/article";
import { useSearchParams } from "react-router";

const ReadPage: React.FC = () => {
	const [searchParams] = useSearchParams();
	const paramArticleID = searchParams.get('article');
	const articleID = paramArticleID != null ? +paramArticleID : null;
	const [articlePage, setArticlePage] = useState<ArticlePage>();

	useEffect(() => {
		const fetchPage = async () => {
			if (articleID != null) {
				const topArticles = await fetchArticlePage(articleID);
				setArticlePage(topArticles);
			}
		};

		fetchPage();
	}, []);

	useEffect(() => {
		console.log(articlePage);
	}, [articlePage]);
	
	return (
		<>
			READ {articleID}
		</>
	);
};

export default ReadPage;
