import styled from "styled-components";
import Flex from "../utils/Flex";
import { ArticleContent, ContentCell } from "../../types/article";
import Cell from "./ContentCell";
import DashedBox from "../utils/DashedBox";

interface BaseProps {
	content: ArticleContent;
	editMode: boolean;
};

interface ContentProps {
	cells: ContentCell[];
	editMode: boolean;
};

const BaseDiv = styled.div`
	width: 100%;
`;

/**
Layout:
[] []
**/
const Content1: React.FC<ContentProps> = ({cells, editMode}) => {
	return (
		<Flex $dir="row" $gap={2}>
			<Cell cell={cells[0]} editMode={editMode} />
			<Cell cell={cells[1]} editMode={editMode} />
		</Flex>
	);
};

const Content: React.FC<BaseProps> = ({content, editMode}) => {
	return (
		<BaseDiv>
			<Content1 cells={content.cells} editMode={editMode} />
		</BaseDiv>
	);
};

export default Content;
