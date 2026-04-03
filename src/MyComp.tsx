import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {
	linearTiming,
	TransitionSeries,
} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';

const Title: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleScale = spring({
		fps,
		frame,
		config: {damping: 100},
	});

	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const subtitleY = interpolate(frame, [25, 45], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div
				style={{
					transform: `scale(${titleScale})`,
					opacity: titleOpacity,
					color: 'white',
					fontSize: 100,
					fontWeight: 'bold',
					fontFamily: 'Arial, sans-serif',
					textAlign: 'center',
				}}
			>
				Remotion
			</div>
			<div
				style={{
					opacity: subtitleOpacity,
					transform: `translateY(${subtitleY}px)`,
					color: 'rgba(255, 255, 255, 0.9)',
					fontSize: 40,
					fontFamily: 'Arial, sans-serif',
					marginTop: 20,
				}}
			>
				React-powered video creation
			</div>
		</AbsoluteFill>
	);
};

const FeatureCard: React.FC<{text: string; icon: string; delay: number}> = ({
	text,
	icon,
	delay,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const progress = spring({
		fps,
		frame: frame - delay,
		config: {damping: 120},
	});

	const opacity = interpolate(progress, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const translateX = interpolate(progress, [0, 1], [-60, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				opacity,
				transform: `translateX(${translateX}px)`,
				display: 'flex',
				alignItems: 'center',
				gap: 24,
				padding: '20px 40px',
				background: 'rgba(255, 255, 255, 0.1)',
				borderRadius: 16,
				backdropFilter: 'blur(10px)',
				marginBottom: 20,
			}}
		>
			<span style={{fontSize: 50}}>{icon}</span>
			<span
				style={{
					color: 'white',
					fontSize: 36,
					fontFamily: 'Arial, sans-serif',
				}}
			>
				{text}
			</span>
		</div>
	);
};

const Features: React.FC = () => {
	return (
		<AbsoluteFill
			style={{
				background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<FeatureCard text="Frame-based animations" icon="🎬" delay={0} />
				<FeatureCard text="React components as scenes" icon="⚛️" delay={8} />
				<FeatureCard text="Transitions & sequences" icon="✨" delay={16} />
				<FeatureCard text="Render to MP4" icon="🎥" delay={24} />
			</div>
		</AbsoluteFill>
	);
};

const Outro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({
		fps,
		frame,
		config: {damping: 80},
	});

	const rotation = interpolate(frame, [0, 90], [0, 360], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div
				style={{
					width: 120,
					height: 120,
					borderRadius: 30,
					background: 'white',
					transform: `scale(${scale}) rotate(${rotation}deg)`,
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					fontSize: 60,
					marginBottom: 40,
				}}
			>
				▶
			</div>
			<div
				style={{
					color: 'white',
					fontSize: 64,
					fontWeight: 'bold',
					fontFamily: 'Arial, sans-serif',
					opacity: interpolate(frame, [15, 35], [0, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					}),
				}}
			>
				Start Building
			</div>
		</AbsoluteFill>
	);
};

export const MyComp: React.FC = () => {
	return (
		<TransitionSeries>
			<TransitionSeries.Sequence durationInFrames={120}>
				<Title />
			</TransitionSeries.Sequence>
			<TransitionSeries.Transition
				timing={linearTiming({durationInFrames: 20})}
				presentation={fade()}
			/>
			<TransitionSeries.Sequence durationInFrames={120}>
				<Features />
			</TransitionSeries.Sequence>
			<TransitionSeries.Transition
				timing={linearTiming({durationInFrames: 20})}
				presentation={fade()}
			/>
			<TransitionSeries.Sequence durationInFrames={100}>
				<Outro />
			</TransitionSeries.Sequence>
		</TransitionSeries>
	);
};
