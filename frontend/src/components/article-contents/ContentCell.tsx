import styled from "styled-components";
import { ContentCell } from "../../types/article";
import DashedBox from "../utils/DashedBox";

interface Props {
	cell: ContentCell;
	editMode: boolean;
};

const baseStyle = `
	width: 100%;
	flex: 1;
`;

const TextDiv = styled.div`
	${baseStyle}
`;

const ImageDiv = styled.div`
	${baseStyle}
`;

const HeaderDiv = styled.div`
	${baseStyle}
`;

const BlankCell: React.FC = () => {
	return (
		<TextDiv>
			<DashedBox style={{ height: "8rem" }}>+</DashedBox>
		</TextDiv>
	);
};

const TextCell: React.FC<Props> = ({cell, editMode}) => {
	return (
		<TextDiv>
			{editMode ? (
				<input value={cell.val1} type="text"></input>
			) : (
				<>{cell.val1}</>
			)}
		</TextDiv>
	);
};

const ImageCell: React.FC<Props> = ({ cell, editMode }) => {
	return (
		<ImageDiv>
			{editMode ? (
				<input value={cell.val1} type="file"></input>
			) : (
				<img src={cell.val1} />
			)}
		</ImageDiv>
	);
}

const HeaderCell: React.FC<Props> = ({ cell, editMode }) => {
	return (
		<HeaderDiv>
			{editMode ? (
				<input value={cell.val1} type="text"></input>
			) : (
				<>{cell.val1}</>
			)}
		</HeaderDiv>
	);
}

const NumberCell: React.FC<Props> = ({ cell, editMode }) => {
	return (
		<HeaderDiv>
			{editMode ? (
				<input value={cell.val1} type="number"></input>
			) : (
				<>{cell.val1}</>
			)}
		</HeaderDiv>
	);
}

const Cell: React.FC<Props> = ({cell, editMode}) => {
	let cellElement: React.JSX.Element;
	
	if (!cell) {
		cellElement = editMode
			? <BlankCell />
			: <></>;
	} else if (cell.cellType == "header") {
		cellElement = <HeaderCell cell={cell} editMode={editMode} />;
	} else if (cell.cellType == "image") {
		cellElement = <ImageCell cell={cell} editMode={editMode} />;
	} else if (cell.cellType == "number") {
		cellElement = <NumberCell cell={cell} editMode={editMode} />;
	} else {
		cellElement = <TextCell cell={cell} editMode={editMode} />
	}

	return cellElement;
};

export default Cell;
