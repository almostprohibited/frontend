import { getYearsOld, isBirthdayWeek } from '@/utils/birthday';
import {
	IconBuildingStore,
	IconConfetti,
	IconMessage,
	IconPalette,
	IconPlugConnectedX,
} from '@tabler/icons-react';
import { Stack, Text, useMantineTheme } from '@mantine/core';
import { CleanLink } from '@/components/CleanLink';

const ANNOUNCEMENT_COUNTDOWN_MS_DEFAULT = 20_000;

export interface AnnouncementObject {
	title: string;
	content: () => React.ReactNode;
	date: string | undefined;
	colour: string;
	icon: React.ReactNode;
	shouldDisplay: () => boolean;
	timeout_ms: number;
}

export default function getActiveAnnouncements() {
	const theme = useMantineTheme();

	const announcements: AnnouncementObject[] = [
		{
			title: 'Happy birthday to us!',
			content: () => {
				const yearsOld = getYearsOld();

				return (
					<Text>
						We're turning {yearsOld} year{yearsOld > 1 ? 's' : ''}{' '}
						old this week! AlmostProhibited was born on June 26th,
						2025.
					</Text>
				);
			},
			date: undefined,
			colour: 'orange',
			icon: <IconConfetti size="2rem" />,
			timeout_ms: ANNOUNCEMENT_COUNTDOWN_MS_DEFAULT,
			shouldDisplay: () => isBirthdayWeek(),
		},
		{
			title: 'Cloudflare Proxy Outage',
			content: () => {
				return (
					<Stack>
						<Text>
							Latulippe and Swamp Donkey Outdoors crawlers are
							going to be down until I figure out what to do about
							them. The server that hosted the Cloudflare proxy
							they used had died.
						</Text>
						<Text>
							I thought that I would be a good sysadmin for once,
							so I applied some updates and restarted the server.
							Turns out the server had enough and the hard drive
							just gave up. Oops.
						</Text>
					</Stack>
				);
			},
			date: 'December 16, 2026',
			colour: theme.colors.pink[8],
			icon: <IconPlugConnectedX size="2rem" />,
			timeout_ms: 30_000,
			shouldDisplay: () => true,
		},
		{
			title: 'Retailer Card Status',
			content: () => {
				return (
					<Stack>
						<Text>
							The retailer cards just below this announcement has
							gotten a face lift!
						</Text>
						<Text>
							The name of the retailers now uses the same
							background and colour that the results use to keep
							things consistent.
						</Text>
						<Text>
							Along with the colour change, the latest crawl
							status is now shown for each retailer. You can find
							a basic breakdown of product count, and whether or
							not my crawlers were successful that night.
						</Text>
					</Stack>
				);
			},
			date: 'November 18, 2026',
			colour: theme.colors.cyan[8],
			icon: <IconPalette size="2rem" />,
			timeout_ms: 45_000,
			shouldDisplay: () => true,
		},
		{
			title: 'Recently Added Retailers',
			content: () => {
				return (
					<Stack>
						<Text>
							<CleanLink link="https://northprosports.com/">
								North Pro Sports
							</CleanLink>
							{' (Saskatchewan) and '}
							<CleanLink link="https://tigerarms.ca">
								Tiger Arms
							</CleanLink>
							{' (BC) '}
							have been added to the site!
						</Text>
					</Stack>
				);
			},
			date: 'October 30, 2026',
			colour: theme.colors.grape[8],
			icon: <IconBuildingStore size="2rem" />,
			timeout_ms: 20_000,
			shouldDisplay: () => true,
		},
		{
			title: 'Google Form Feedback - Thanks',
			content: () => {
				return (
					<Stack>
						<Text>
							Thanks to those that took the time to fill out the
							feedback form, your feedback and extra comments are
							much appreciated!
						</Text>
						<Text>
							Judging from the form, the next new feature that
							people want to see the most is the stock and price
							drop notification system. Stay tuned for updates on
							this.
						</Text>
					</Stack>
				);
			},
			date: 'March 21, 2026',
			colour: theme.colors.teal[3],
			icon: <IconMessage size="2rem" />,
			timeout_ms: ANNOUNCEMENT_COUNTDOWN_MS_DEFAULT,
			shouldDisplay: () => true,
		},
	];

	return announcements.filter((announcement) => announcement.shouldDisplay());
}
