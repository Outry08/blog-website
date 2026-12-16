import styled from "styled-components";
import Flex from "../components/utils/Flex";
import { ArticleCardInfo } from "../types/article";
import ArticleGrid from "../components/article/ArticleGrid";
import TopicDiv from "../components/page/TopicDiv";
import { useEffect, useState } from "react";
import { fetchTopNArticles } from "../services/article.service";
import DashedBox from "../components/utils/DashedBox";
import { useNavigate } from "react-router";
import Icon from "../components/utils/Icon";
import { BiRightArrowAlt } from "react-icons/bi";

const LogoImg = styled.img`
	height: 20rem;
	margin-right: -50px;
`;

const numArticles = 3;

const HomePage: React.FC = () => {
	const [articles, setArticles] = useState<ArticleCardInfo[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchArticles = async () => {
			const topArticles = await fetchTopNArticles(numArticles);
			setArticles(topArticles);
		};

		fetchArticles();
	}, []);

	return (<>
		<Flex $dir="column" $gap={2} style={{ padding: "1% 2.5%" }}>
			<Flex $dir="row" $center>
				<h1 style={{ textAlign: "right" }}>Fan</h1>
				<LogoImg src="tempLogo2.png" />
				<h1 style={{ textAlign: "left" }}>Base</h1>
			</Flex>
			<h4>Read all sorts of thoughts and opinions about all sorts of things!</h4>
			{ articles.length > 0 && (<>
				<h2 style={{ width: "100%" }}>Recent Articles:</h2>
				<Flex $dir="row" $gap={1} $align="stretch">
					<ArticleGrid articles={articles} minCols={numArticles} maxCols={numArticles} />
					<DashedBox
						style={{
							width: "min-content",
							padding: "0 0.5rem",
						}}
						onClick={() => navigate("articles")}
					>
						<p>MORE ARTICLES</p>
						<Icon Icon={BiRightArrowAlt} iconProps={{ size: 30 }} />
					</DashedBox>
				</Flex>
			</>)}
			<TopicDiv />
			<div />
		</Flex>
	</>);
};

export default HomePage;
