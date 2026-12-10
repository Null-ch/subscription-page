import {
    IconBrandDiscord,
    IconBrandTelegram,
    IconBrandVk,
    IconCopy,
    IconLink,
    IconMessageChatbot
} from '@tabler/icons-react'
import { ActionIcon, Button, Group, Image, Stack, Text } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useClipboard } from '@mantine/hooks'
import { modals } from '@mantine/modals'
import { renderSVG } from 'uqr'

import { constructSubscriptionUrl } from '@shared/utils/construct-subscription-url'
import { useSubscription } from '@entities/subscription-info-store'
import { vibrate } from '@shared/utils/vibrate'
import { useTranslation } from '@shared/hooks'

import classes from './subscription-link.module.css'

interface IProps {
    hideGetLink: boolean
    supportUrl: string
}

export const SubscriptionLinkWidget = ({ supportUrl, hideGetLink }: IProps) => {
    const { t, baseTranslations, currentLang } = useTranslation()
    const subscription = useSubscription()
    const clipboard = useClipboard({ timeout: 10000 })

    const subscriptionUrl = constructSubscriptionUrl(
        window.location.href,
        subscription.user.shortUuid
    )

    const handleCopy = () => {
        notifications.show({
            title: t(baseTranslations.linkCopied),
            message: t(baseTranslations.linkCopiedToClipboard),
            color: 'cyan'
        })
        clipboard.copy(subscriptionUrl)
    }

    const supportIcons = {
        't.me': IconBrandTelegram,
        'discord.com': IconBrandDiscord,
        'vk.com': IconBrandVk
    }
    const SupportIcon =
        Object.entries(supportIcons).find(([domain]) => supportUrl.includes(domain))?.[1] ??
        IconMessageChatbot
    const supportLabel = currentLang === 'ru' ? '?????????' : 'Support'

    const handleGetLink = () => {
        vibrate('tap')

        const subscriptionQrCode = renderSVG(subscriptionUrl, {
            whiteColor: '#f2efe8',
            blackColor: '#100f0e'
        })

        modals.open({
            centered: true,
            title: t(baseTranslations.getLink),
            classNames: {
                content: classes.modalContent,
                header: classes.modalHeader,
                title: classes.modalTitle
            },
            children: (
                <Stack align="center">
                    <Image
                        src={`data:image/svg+xml;utf8,${encodeURIComponent(subscriptionQrCode)}`}
                        style={{ borderRadius: 'var(--mantine-radius-md)' }}
                    />
                    <Text c="white" fw={600} size="lg" ta="center">
                        {t(baseTranslations.scanQrCode)}
                    </Text>
                    <Text c="dimmed" size="sm" ta="center">
                        {t(baseTranslations.scanQrCodeDescription)}
                    </Text>

                    <Button
                        fullWidth
                        leftSection={<IconCopy />}
                        onClick={handleCopy}
                        radius="md"
                        variant="light"
                    >
                        {t(baseTranslations.copyLink)}
                    </Button>
                </Stack>
            )
        })
    }

    return (
        <Group gap="xs" justify="center" ml={{ base: 0, sm: 'auto' }}>
            {!hideGetLink && (
                <Button
                    className={classes.linkButton}
                    leftSection={<IconLink size={17} stroke={1.7} />}
                    onClick={handleGetLink}
                    radius="xl"
                    variant="default"
                >
                    {t(baseTranslations.getLink)}
                </Button>
            )}

            {supportUrl !== '' && (
                <ActionIcon
                    aria-label={supportLabel}
                    className={classes.supportButton}
                    component="a"
                    href={supportUrl}
                    radius="xl"
                    rel="noopener noreferrer"
                    size={40}
                    target="_blank"
                    title={supportLabel}
                    variant="default"
                >
                    <SupportIcon size={18} stroke={1.7} />
                </ActionIcon>
            )}
        </Group>
    )
}
