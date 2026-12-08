import { PropsWithChildren } from "react";
import styled from "styled-components";

const DashedBoxBase = styled.div`
	text-align: center;
	border: 2px dashed;
	border-radius: 1rem;
	transition: 0.3s;

	&:hover {
		background-color: #EEEEEE;
		cursor: pointer;
	}
`;

const ChildrenBase = styled.div`
	position: relative;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
`;

interface DashedBoxProps {
	style?: React.CSSProperties;
	onClick?: () => void;
};

const DashedBox: React.FC<PropsWithChildren<DashedBoxProps>> = ({ style, onClick, children }) => {
	return (
		<DashedBoxBase onClick={onClick} style={style}>
			<ChildrenBase>{children}</ChildrenBase>
		</DashedBoxBase>
	);
};

export default DashedBox;
