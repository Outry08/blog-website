import Flex from "../utils/Flex";
import styled from "styled-components";
import { ArticleCardInfo } from "../../types/article";
import { ArticleTag } from "../utils/Tag";
import { fetchArticle } from "../../services/article.service";
import { createSearchParams, useNavigate } from "react-router";

const CardContainer = styled.div`
	max-width: 100%;
	border-radius: 1.1rem;
	overflow: hidden;

	&:hover {
		background-color: #EEEEEE;
	}	
`;

const ThumbnailContainer = styled.div`
	aspect-ratio: 16/9;
	width: 100%;
	min-height: 0;
	border-radius: 1rem;
`;

const Thumbnail = styled.img`
	display: block;
	height: 100%;
	width: auto;
	max-width: 100%;
	margin: auto;
	border-radius: 1rem;
`;

interface ArticleCardProps {
	articleInfo: ArticleCardInfo;
	style?: React.CSSProperties;
};

const ArticleCard: React.FC<ArticleCardProps> = ({
	articleInfo,
	style,
}) => {
	const navigate = useNavigate();
	
	return (
		<CardContainer style={{ ...style }} className="shadowBorder shadowButton"
			onClick={async () => navigate({
				pathname: "read",
				search: `${createSearchParams({
					article: `${articleInfo.articleID}`
				})}`
			})}
		>
			<Flex $dir="column" $align="left" $between style={{ height: "100%" }}>
				<ThumbnailContainer>
					<ArticleTag type={articleInfo.type} style={{ position: "absolute", margin: "0.5rem" }} />
					<Thumbnail src={articleInfo.imageURL} />
				</ThumbnailContainer>
				<Flex $dir="column" $align="left" $between style={{ margin: "0.5rem", flexGrow: "1" }}>
					<h5>{articleInfo.headline}</h5>
					<Flex $dir="row" $between>
						<h6>{articleInfo.topic}</h6>
						<h6>{
							articleInfo.datePublished
								? articleInfo.datePublished.toDateString()
								: "-----------------"
						}</h6>
					</Flex>
				</Flex>
			</Flex>
		</CardContainer>
	);
};

export default ArticleCard;
