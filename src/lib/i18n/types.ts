import type { LocaleSlug } from './config';

export interface LocalizedFaq {
	q: string;
	a: string;
}

export interface LocalizedStep {
	label: string;
	title: string;
	desc: string;
	screenshot: string;
	alt: string;
}

export interface LocalizedRoutine {
	title: string;
	desc: string;
}

export interface LocalizedMission {
	name: string;
	detail: string;
}

export interface LocalizedComparisonRow {
	feature: string;
	clockIt: string;
	competitor: string;
}

export interface LocalizedContent {
	slug: LocaleSlug;
	ctaDownload: string;
	ctaPlaySearchHint: string;
	ctaAlarmyLink: string;
	ctaCalculatorLink: string;
	ctaBackToLanding: string;
	updatedLabel: string;
	bylinePrefix: string;
	bylineRole: string;
	breadcrumbHome: string;
	faqHeading: string;
	landing: {
		metaTitle: string;
		metaDescription: string;
		ogTitle: string;
		ogImageAlt: string;
		badge: string;
		h1: string;
		subtitle: string;
		directAnswerLabel: string;
		directAnswer: string;
		trustBullets: readonly string[];
		stepsHeading: string;
		stepsIntro: string;
		steps: readonly LocalizedStep[];
		missionsHeading: string;
		missionsIntro: string;
		missions: readonly LocalizedMission[];
		routinesHeading: string;
		routines: readonly LocalizedRoutine[];
		batteryHeading: string;
		batteryIntro: string;
		batteryTips: readonly string[];
		closingHeading: string;
		closingText: string;
		faqs: readonly LocalizedFaq[];
	};
	alarmy: {
		metaTitle: string;
		metaDescription: string;
		ogImageAlt: string;
		category: string;
		h1: string;
		subtitle: string;
		directAnswerLabel: string;
		directAnswer: string;
		tableHeading: string;
		tableIntro: string;
		colFeature: string;
		colClockIt: string;
		colAlarmy: string;
		rows: readonly LocalizedComparisonRow[];
		whenAlarmyHeading: string;
		whenAlarmyIntro: string;
		whenAlarmyPoints: readonly string[];
		faqs: readonly LocalizedFaq[];
	};
}
