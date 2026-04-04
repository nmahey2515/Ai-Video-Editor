import {Composition} from 'remotion';
import {WFEPromo} from './WFEPromo';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="WFEPromo"
				component={WFEPromo}
				durationInFrames={300}
				width={1920}
				height={1080}
				fps={30}
				defaultProps={{}}
			/>
		</>
	);
};
