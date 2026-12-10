import { Center, Container, Flex, Stack, Title } from '@mantine/core'
import { TSubscriptionPagePlatformKey } from '@remnawave/subscription-page-types'

import {
    AccordionBlockRenderer,
    CardsBlockRenderer,
    InstallationGuideConnector,
    MinimalBlockRenderer,
    RawKeysWidget,
    SubscriptionInfoCardsWidget,
    SubscriptionInfoCollapsedWidget,
    SubscriptionInfoExpandedWidget,
    SubscriptionLinkWidget,
    TimelineBlockRenderer
} from '@widgets/main'
import { useAppConfig, useAppConfigStoreActions, useCurrentLang } from '@entities/app-config-store'
import { LanguagePicker } from '@shared/ui/language-picker/language-picker.shared'
import { Page } from '@shared/ui'

interface IMainPageComponentProps {
    isMobile: boolean
    platform: TSubscriptionPagePlatformKey | undefined
}

const BLOCK_RENDERERS = {
    cards: CardsBlockRenderer,
    timeline: TimelineBlockRenderer,
    accordion: AccordionBlockRenderer,
    minimal: MinimalBlockRenderer
} as const

const SUBSCRIPTION_INFO_BLOCK_RENDERERS = {
    cards: SubscriptionInfoCardsWidget,
    collapsed: SubscriptionInfoCollapsedWidget,
    expanded: SubscriptionInfoExpandedWidget,
    hidden: null
} as const

export const MainPageComponent = ({ isMobile, platform }: IMainPageComponentProps) => {
    const config = useAppConfig()
    const currentLang = useCurrentLang()
    const { setLanguage } = useAppConfigStoreActions()

    const brandName = config.brandingSettings.title
    const { hideGetLinkButton } = config.baseSettings
    const { supportUrl } = config.brandingSettings
    const hasSubscriptionActions = !hideGetLinkButton || supportUrl !== ''

    const hasPlatformApps: Record<TSubscriptionPagePlatformKey, boolean> = {
        ios: Boolean(config.platforms.ios?.apps.length),
        android: Boolean(config.platforms.android?.apps.length),
        linux: Boolean(config.platforms.linux?.apps.length),
        macos: Boolean(config.platforms.macos?.apps.length),
        windows: Boolean(config.platforms.windows?.apps.length),
        androidTV: Boolean(config.platforms.androidTV?.apps.length),
        appleTV: Boolean(config.platforms.appleTV?.apps.length)
    }

    const atLeastOnePlatformApp = Object.values(hasPlatformApps).some((value) => value)

    const SubscriptionInfoBlockRenderer =
        SUBSCRIPTION_INFO_BLOCK_RENDERERS[config.uiConfig.subscriptionInfoBlockType]

    return (
        <Page>
            <Container
                maw={760}
                px={{ base: 'md', sm: 'lg', md: 'xl' }}
                pb="xl"
                pt={{ base: 'lg', sm: 'xl' }}
                style={{ position: 'relative', zIndex: 1 }}
            >
                <Stack gap="lg">
                    {(SubscriptionInfoBlockRenderer || hasSubscriptionActions) && (
                        <Stack
                            className={
                                SubscriptionInfoBlockRenderer ? 'subscription-overview' : undefined
                            }
                            gap="md"
                        >
                            <Flex
                                align="center"
                                gap="xs"
                                justify={{ base: 'center', sm: 'space-between' }}
                                wrap="wrap"
                            >
                                {SubscriptionInfoBlockRenderer && (
                                    <Title
                                        className="subscription-heading"
                                        order={1}
                                        size="h2"
                                        ta={{ base: 'center', sm: 'start' }}
                                    >
                                        {config.baseSettings.metaTitle || brandName}
                                    </Title>
                                )}
                                {hasSubscriptionActions && (
                                    <SubscriptionLinkWidget
                                        hideGetLink={hideGetLinkButton}
                                        supportUrl={supportUrl}
                                    />
                                )}
                            </Flex>
                            {SubscriptionInfoBlockRenderer && (
                                <SubscriptionInfoBlockRenderer isMobile={isMobile} />
                            )}
                        </Stack>
                    )}

                    {atLeastOnePlatformApp && (
                        <InstallationGuideConnector
                            BlockRenderer={
                                BLOCK_RENDERERS[config.uiConfig.installationGuidesBlockType]
                            }
                            hasPlatformApps={hasPlatformApps}
                            isMobile={isMobile}
                            platform={platform}
                        />
                    )}

                    <RawKeysWidget isMobile={isMobile} />

                    <Center>
                        <LanguagePicker
                            currentLang={currentLang}
                            locales={config.locales}
                            onLanguageChange={setLanguage}
                        />
                    </Center>
                </Stack>
            </Container>
        </Page>
    )
}
