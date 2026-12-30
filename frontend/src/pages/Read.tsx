import { useEffect, useState } from "react";
import { fetchArticlePage } from "../services/article.service";
import { ArticlePage } from "../types/article";
import { useSearchParams } from "react-router";
import Content from "../components/article-contents/ArticleContent";
import Flex from "../components/utils/Flex";

const ReadPage: React.FC = () => {
	const [searchParams] = useSearchParams();
	const paramArticleID = searchParams.get('article');
	const articleID = paramArticleID != null ? +paramArticleID : null;
	const [articlePage, setArticlePage] = useState<ArticlePage>();

	useEffect(() => {
		const fetchPage = async () => {
			if (articleID != null) {
				const page = await fetchArticlePage(articleID);
				setArticlePage(page);
			}
		};

		fetchPage();
	}, []);

	useEffect(() => {
		console.log("CAVE!", articlePage);
	}, [articlePage]);
	
	return (
		<Flex $dir="column" $gap={2} style={{ padding: "1% 2.5%" }}>
			<div>READ {articleID}</div>
			{articlePage?.contents.map(c => <Content content={c} editMode={false}/>)}
		</Flex>
	);
};

export default ReadPage;
