---
type: Architecture
title: '컴포넌트와 스타일'
description: '공통 UI 계층, Panda CSS와 앱 화면 검증을 설명한다.'
tags: [components, panda-css]
status: draft
updated: '2027-01-01T06:34:58Z'
generated:
  by: codex/gpt-6
  at: '2026-11-03T06:11:12Z'
source_revision: b95a29fd90c627d33943280a133b1d428f4105d5
working_tree_sources:
  - src/types/component-contracts/context-ShopShell.d.ts
  - src/components/common/molecules/FormFields/PasswordHint.tsx
  - src/components/common/atoms/FormField.tsx
  - src/app/events/layout.tsx
  - src/app/events/[slug]/_components/MembershipEvent.tsx
  - public/images/events/membership/
  - public/fonts/TheFutureHOKAMono-Regular.woff2
  - src/styles/bondi10Event.ts
  - src/app/events/[slug]/_components/Bondi10Event.tsx
  - src/app/events/[slug]/_components/Bondi10Notification.tsx
  - public/images/events/lets-fly-korea/
  - src/styles/eventHtml.ts
  - src/styles/letsFlyKoreaEvent.ts
  - src/app/events/[slug]/_components/LetsFlyKoreaEvent.tsx
  - src/app/events/[slug]/_components/LetsFlyKoreaControls.tsx
  - src/lib/campaignInteractions.ts
  - public/images/events/lets-fly-korea/benefit-coupon-pc.webp
  - public/images/events/lets-fly-korea/benefit-service-pc.webp
  - src/components/common/layouts/RegisteredHtml.tsx
  - src/styles/collaborationsHtml.ts
  - src/types/component-contracts/app-page.d.ts
  - src/components/common/molecules/LegalDocument.tsx
  - src/components/common/molecules/Breadcrumb.tsx
  - src/components/support/CustomerCenterLayout.tsx
  - src/components/common/atoms/Icon.assets.ts
  - public/images/icon/user-hair-solid.svg
  - public/images/icon/truck-solid.svg
  - src/components/common/molecules/CautionSection.tsx
  - src/components/common/molecules/ProductCard/ProductCard.recipe.tsx
  - src/app/_components/home.recipe.tsx
  - src/app/checkout/_components/CheckoutAgreement.tsx
  - src/components/catalog/catalogHeading.recipe.tsx
  - src/lib/useListingLoadMore.ts
  - src/app/products/featured/[gender]/[listing]/_components/FeaturedProductResults.tsx
  - src/app/products/featured/[gender]/[listing]/featuredProductFixture.ts
  - src/app/collection/_components/SpecialExhibitionContent.tsx
  - src/app/collection/_components/specialExhibition.data.ts
  - src/components/running-session/RunningSession.recipe.tsx
  - src/components/membership/MembershipRewards.recipe.tsx
  - src/app/cart/_components/CartContent.tsx
  - src/components/common/molecules/AmountRow.tsx
  - src/components/common/atoms/Checkbox.tsx
  - public/images/icon/hoka-checkbox-disabled.svg
  - src/components/catalog/plp.recipe.tsx
  - src/components/common/atoms/SegmentedControl.tsx
  - src/lib/formatProductOptions.ts
  - src/types/component-contracts/app-signup-information-page.d.ts
  - src/app/products/[id]/_components/ProductDetailContent.tsx
  - src/app/products/[id]/productDetailPreviews.ts
  - src/app/support/after-sales/_components/AfterSalesContent.tsx
  - src/app/support/member-benefits/_components/MemberBenefitsContent.tsx
  - src/components/membership/rewards-data.ts
  - src/components/membership/MembershipRewards.tsx
  - src/context/ShopPreviewContext.ts
  - src/components/common/molecules/ContentHeader.tsx
  - src/app/support/notices/_components/NoticesList.tsx
  - src/components/common/organisms/Address/AddressList.tsx
  - src/app/cart/_components/CartOrderActions.tsx
  - src/components/common/atoms/DataList.recipe.tsx
  - src/app/cart/_components/CartEmptyContent.tsx
  - src/app/cart/_components/CartEmptyState.tsx
  - .agents/skills/hoka-markup-handoff/references/component-quality.md
  - src/components/common/atoms/EmptyState.recipe.tsx
  - src/app/checkout/_components/CheckoutCouponDialog.tsx
  - src/components/common/molecules/DateRangeSearch.tsx
  - src/app/checkout/_components/CheckoutPayment.tsx
  - src/components/common/atoms/NumberStepper.tsx
  - src/app/checkout/_components/CheckoutSummary.tsx
  - src/app/mypage/orders/_components/OrderTrackingDialog.tsx
  - src/app/login/find-account/id-confirmation-modal/page.tsx
  - src/app/signup/information/_components/RegistrationContent.tsx
  - src/app/publishing-guide/_components/ModalGuide.tsx
  - src/components/common/layouts/ModalDialog.recipe.tsx
  - src/app/products/[id]/productDetailPreviews.ts
  - src/components/running-session/RunningSessionPage.tsx
  - src/app/support/inquiries/new/_components/InquiryFormStatePreview.tsx
  - src/app/support/inquiries/new/_components/InquiryFormLayout.tsx
  - src/app/publishing-guide/_components/CarouselGuide.tsx
  - src/components/common/molecules/CarouselSection.tsx
  - src/app/screen-index/page.tsx
  - src/app/screen-index/screenChangeHistory.ts
  - src/app/screen-index/screenChangeHistory.generated.json
  - src/app/support/inquiries/new/_components/InquiryFormContent.tsx
  - src/components/common/molecules/PreviousTermsPicker.tsx
  - src/components/common/atoms/Dropdown.tsx
  - public/images/icon/chevron-down-compact.svg
  - src/app/wh/_components/work-history-animations.css
  - src/app/wh/_components/FileSummary.tsx
  - src/app/wh/loading.tsx
  - src/app/wh/_components/WorkHistoryLoading.tsx
  - src/app/wh/_components/WorkHistory.tsx
  - src/app/publishing-guide/_components/FormGuide.tsx
  - src/app/mypage/event-entries/_components/RunningSessionEntriesContent.tsx
  - src/app/screen-index/screenDevelopers.ts
  - src/app/support/inquiries/new/order-products/_components/InquiryOrderLookup.tsx

  - src/components/common/atoms/Icon.tsx
  - src/components/common/atoms/Icon.assets.ts
  - src/app/publishing-guide/_components/IconGuide.tsx
  - public/images/icon/README.md
  - src/app/mypage/orders/_components/OrderClaimRequest.tsx
  - src/app/mypage/orders/_components/OrdersPage.tsx
  - src/app/mypage/orders/_components/OrdersContent.tsx
  - src/app/mypage/_components/MyPageFrame.tsx
  - src/components/orders/orders.data.ts
  - src/components/orders/orders.types.ts
  - public/images/icon/product-carousel-caret.svg
  - src/app/publishing-guide/_components/ProductCardGuide.tsx
  - src/components/common/atoms/Badge.tsx
  - src/types/component-contracts/components-common-molecules-ProductCard-ProductCard.d.ts
  - src/app/screen-index/screenProgress.ts
  - src/app/launch-calendar/page.tsx
  - src/app/launch-calendar/in-stock/page.tsx
  - src/app/launch-calendar/upcoming/page.tsx
  - src/app/launch-calendar/clifton-11-gtx/page.tsx
  - src/app/launch-calendar/_components/LaunchCalendarContent.tsx
  - src/app/launch-calendar/_components/LaunchCalendarDetail.tsx
  - src/app/launch-calendar/launchCalendar.data.ts
  - src/stories/features/launch-calendar/LaunchCalendar.Web.stories.tsx
  - src/stories/features/launch-calendar/LaunchCalendar.Mobile.stories.tsx
  - src/app/mypage/orders/_components/OrderDetails.tsx
  - src/app/mypage/orders/_components/OrdersProducts.tsx
  - src/components/common/molecules/OrderProductSummary.tsx
  - public/images/icon/bag-shopping.svg
  - src/app/mypage/orders/_components/OrdersStatus.tsx
  - public/images/icon/calendar.svg
  - src/app/mypage/orders/_components/OrdersList.tsx
  - src/stories/features/orders/OrdersStatus.stories.tsx
  - src/components/common/molecules/PreviousTermsPicker.tsx
  - src/app/signup/terms/_components/SignupTermsStatePreview.tsx
  - src/components/phone-verification/PhoneVerificationStatePreview.tsx
  - src/app/checkout/preview-shipping/page.tsx
  - src/app/checkout/preview-delivery-request/page.tsx
  - src/app/mypage/preview-logout/page.tsx
  - src/app/mypage/coupons/preview-employee/page.tsx
  - src/app/mypage/addresses/preview-delete/page.tsx
  - src/app/login/preview-help/page.tsx
  - src/app/signup/terms/preview-detail/page.tsx
  - src/app/login/account-locked/verification/preview-carriers/page.tsx
  - src/app/login/account-locked/verification/preview-required-terms/page.tsx
  - src/app/login/account-locked/verification/preview-optional-terms/page.tsx
  - src/app/login/account-locked/verification/preview-previous-terms/page.tsx
  - src/app/cart/preview-limit/page.tsx
  - src/app/cart/_components/CartModalPreview.tsx
  - src/app/_components/HomeContent.tsx
  - public/images/icon/catalog-filter-close.svg
  - src/types/component-contracts/components-common-molecules-HomeCarouselSection-HomeCarouselSection.d.ts
  - src/components/common/molecules/HomeCarouselSection.tsx
  - src/components/common/atoms/EmptyState.tsx
  - src/components/common/atoms/DataTable.tsx
  - src/app/support/notices/_components/NoticesContent.tsx
  - src/app/support/faq/_components/FaqContent.tsx
  - src/stories/components/common/atoms/EmptyState/EmptyState.stories.tsx
  - public/images/navigation/clifton-utl.webp
  - src/app/support/inquiries/_components/InquiryListContent.tsx
  - src/app/support/inquiries/_components/InquiryListLayout.tsx
  - src/app/support/inquiries/_components/InquiryListPreview.tsx
  - src/app/support/inquiries/new/_components/InquiryFormContent.tsx
  - src/app/support/care/_components/CareContent.tsx
  - src/components/care-guide/CareInstructions.tsx
  - src/components/care-guide/care.data.ts
  - src/components/common/molecules/SupportTabs.tsx
  - src/app/support/_components/SupportContacts.tsx
  - src/app/products/[id]/_components/ProductDetailContent.tsx
  - src/app/products/preview-restock/page.tsx
  - src/app/mypage/coupons/_components/CouponManagement.tsx
  - src/stories/features/mypage/MyPage.Coupons.Web.stories.tsx
  - src/stories/features/mypage/MyPage.Coupons.Mobile.stories.tsx
  - src/stories/features/binding/RemainingBinding.stories.tsx
  - public/images/mypage/coupon.svg
  - src/stories/features/mypage/MyPage.RestockAlerts.Web.stories.tsx
  - src/app/mypage/profile/_components/ProfileContent.tsx
  - src/app/mypage/profile/_components/ProfileStatePreview.tsx
  - src/stories/features/mypage/MyPage.Profile.Binding.stories.tsx
  - src/app/mypage/addresses/_components/AddressManagement.tsx
  - src/app/mypage/addresses/_components/AddressStatePreview.tsx
  - src/app/mypage/event-entries/_components/RunningSessionEntriesContent.tsx
  - src/app/mypage/event-entries/eventEntries.data.ts
  - src/app/mypage/_components/MyPageProductHistory.tsx
  - src/components/common/molecules/ProductCard/ProductCard.tsx
  - src/components/common/molecules/ProductCard/productCardTypography.ts
  - src/components/common/molecules/ProductOptionList.tsx
  - src/app/mypage/rewards/_components/RewardsContent.tsx
  - src/context/MyPageDataContext.ts
  - src/stories/features/mypage/MyPage.Rewards.Web.stories.tsx
  - src/app/mypage/_components/MyPageContent.tsx
  - src/app/login/find-account/password-reset/_components/PasswordResetContent.tsx
  - src/app/login/account-locked/complete/page.tsx
  - src/app/signup/verify/_components/IdentityVerificationContent.tsx
  - src/types/component-contracts/app-login-find-account-page.d.ts
  - src/app/login/find-account/_components/FindAccountContent.tsx
  - src/app/login/find-account/_components/FindAccountStatePreview.tsx
  - src/styles/global.scss
  - src/app/**/page.tsx
  - src/app/**/_components/*.tsx
  - src/components/catalog/ProductListingPage.tsx
  - src/app/mypage/orders/_components/OrdersPage.tsx
  - src/components/phone-verification/PhoneVerificationContent.tsx
  - src/components/common/layouts/AccountPageLayout.tsx
  - src/app/login/_components/LoginContent.tsx
  - src/app/signup/_components/SignupContent.tsx
  - src/app/signup/complete/page.tsx
  - src/app/signup/terms/_components/SignupTermsContent.tsx
  - src/components/common/molecules/HelpTips.tsx
  - src/app/publishing-guide/_components/HelpTipsGuide.tsx
  - src/app/publishing-guide/page.tsx
  - public/images/icon/arrow.svg
  - public/images/icon/info.svg
  - public/images/icon/question.svg
  - src/app/support/store/_components/StoreContent.tsx
  - src/app/publishing-guide/_components/TypographyGuide.tsx
  - src/app/publishing-guide/_components/ButtonGuide.tsx
  - src/app/publishing-guide/_components/FormGuide.tsx
  - src/app/mypage/reviews/_components/ReviewsContent.tsx
  - src/app/mypage/reviews/reviewFixtures.ts
  - src/stories/features/mypage/MyPage.Reviews.Web.stories.tsx
  - src/stories/features/mypage/MyPage.Reviews.Mobile.stories.tsx
  - src/app/mypage/_components/MyPageFrame.tsx
  - src/app/mypage/mypage.data.ts
  - src/app/mypage/orders/_components/OrdersPage.tsx
  - src/app/screen-index/screenConnections.ts
  - src/data/screenRegistry.ts
  - src/app/login/preview-error/page.tsx
  - src/app/login/_components/LoginContent.tsx
  - src/app/cart/preview-empty/page.tsx
  - src/app/cart/_components/CartDialogs.tsx
  - src/app/cart/_components/CartProductSection.tsx
  - src/app/cart/cart-preview.ts
  - src/app/**/_components/*.tsx
  - src/app/**/page.tsx
  - AGENTS.md
  - .codex/skills/component-reusability/SKILL.md
  - .codex/skills/component-reusability/references/page-ownership.md
  - .codex/skills/component-reusability/references/single-parent-consolidation.md
  - src/components/screen-index/DesignGuideTypography.tsx
  - src/components/common/atoms/Typography.tsx
  - src/components/common/atoms/Typography.tone.ts
  - src/styles/global.scss
  - src/stories/components/common/atoms/Typography/Typography.stories.tsx
  - src/app/publishing-guide/_components/TypographyGuide.tsx
  - src/app/publishing-guide/_components/ButtonGuide.tsx
  - src/app/publishing-guide/_components/GuideCode.tsx
  - src/components/common/layouts/ContentLayout.tsx
  - src/app/screen-index/storybookLinks.ts
  - src/stories/features/screen-index/IaStructurePage.stories.tsx
  - tests/screen-progress.test.mjs
  - scripts/screen-files.mjs
  - src/app/screen-index/screenConnections.ts
  - src/app/screen-index/_components/IaStructurePage.tsx
  - src/app/screen-index/sourceGraph.generated.json
  - tests/screen-files.test.mjs
  - src/types/binding.ts
  - src/app/checkout/_components/CheckoutComplete.tsx
  - src/app/checkout/_components/CheckoutLayout.tsx
  - src/components/orders/OrderPageLayout.tsx
  - src/components/common/organisms/OrderRecommendations.tsx
  - src/stories/features/binding/RemainingBinding.stories.tsx
  - src/components/common/molecules/BindingFeedback.tsx
  - src/components/run-club/runClub.data.ts
  - src/components/orders/orders.types.ts
  - src/components/orders/orders.data.ts
  - src/components/find-account/IdConfirmationMessage.tsx
  - src/components/common/organisms/EmailAddressFields.tsx
  - src/components/common/atoms/Wishlist.tsx
  - src/components/catalog/product-listing/productListingMetadata.ts
  - src/components/care-guide/care.data.ts
  - src/stories/components/common/atoms/Button/Button.stories.tsx
  - src/stories/components/common/atoms/Checkbox/Checkbox.stories.tsx
  - src/stories/components/common/atoms/RatingStars/RatingStars.stories.tsx
  - src/stories/components/common/atoms/Typography/Typography.stories.tsx
  - src/stories/components/common/layouts/ContentLayout/ContentLayout.stories.tsx
  - src/stories/components/common/layouts/ModalDialog/ModalDialog.stories.tsx
  - src/stories/components/common/molecules/ContentHeader/ContentHeader.stories.tsx
  - src/hooks/useRequestAction.ts
  - src/stories/features/binding/Binding.stories.tsx
  - src/components/common/molecules/ProductDetailImage.tsx
  - src/components/common/organisms/SystemStatusPage.tsx
  - src/components/common/layouts/AccountPageLayout.tsx
  - src/types/component-contracts/components-common-layouts-MainSection.d.ts
  - src/components/common/layouts/ModalDialog.tsx
  - src/components/common/molecules/ProductOptionList.tsx
  - src/components/common/layouts/OrderActionBar.tsx
  - src/components/common/layouts/MainSection.tsx
  - src/components/support/CustomerCenterLayout.tsx
  - src/types/type-tests/Button.type-test.tsx
  - src/stories/components/common/atoms/IconButton/IconButtonDocs.tsx
  - src/stories/components/common/atoms/Button/ButtonDocs.tsx
  - src/components/common/atoms/Button.tsx
  - src/app/support/inquiries/new/page.tsx
  - src/app/products/[id]/page.tsx
  - src/context/ShopShell.tsx
  - src/components/common/layouts/CustomerCenterLayout.tsx
  - src/components/common/layouts/SidebarNavigationLayout.tsx
  - .storybook/fonts.scss
  - src/app/layout.tsx
  - src/app/products/[id]/_components/ProductDetailViewerContent.tsx
  - src/components/product/ProductDetailImage.tsx
  - .codex/skills/component-reusability/references/nextjs-integration.md
  - tsconfig.json
  - next.config.ts
  - src/components/common/molecules/ProductThumbnail.tsx
  - src/components/common/organisms/Product/ProductGallery.tsx
  - src/stories/components/common/organisms/Product/ProductGallery/ProductGallery.stories.tsx
  - src/stories/features/screen-index/IaStructurePage.stories.tsx
  - src/app/screen-index/screenConnections.ts
  - src/components/common/layouts/AccountFormLayout/AccountFormLayout.tsx
  - src/components/
  - src/stories/
  - src/types/component-contracts/
  - eslint.config.js
  - src/components/product/ProductSelectedOptions.tsx
  - src/app/products/[id]/page.tsx
  - src/components/product/ProductDetailPanel.tsx
  - src/components/product/ProductDetailContent.tsx
  - src/stories/features/product/ProductSelectedOptions.stories.tsx
  - src/stories/features/product/ProductDetailPage.scenarios.tsx
  - src/stories/features/product/ProductDetailPage.stories.tsx
  - src/stories/features/product/ProductDetailPage.mobile.stories.tsx
  - src/app/mypage/profile/page.tsx
  - src/components/mypage/ProfileEditForm.tsx
  - src/components/mypage/ProfileReadView.tsx
  - src/app/mypage/profile/mypage-profile.types.ts
  - src/components/catalog/ProductListingFilterPanel.tsx
  - src/components/catalog/ProductListingPage.tsx
  - src/components/catalog/product-listing/ProductListingContent.tsx
  - src/context/ShopShell.tsx
  - src/components/catalog/product-listing/SearchListingLayout.tsx
  - src/components/catalog/product-listing/ProductListingLayout.tsx
  - src/components/common/atoms/Typography/Typography.tsx
  - src/components/common/atoms/SectionHeader/SectionHeader.tsx
  - src/components/common/molecules/MainContentCard/MainContentCard.tsx
  - src/components/common/molecules/MainSection/MainSection.tsx
  - src/app/page.tsx
  - src/components/catalog/product-listing/ProductListTitle.tsx
  - src/components/home/HomeLayout.tsx
  - src/stories/components/common/atoms/Typography/Typography.CatalogTitle.stories.tsx
  - src/components/common/molecules/ProductCard/ProductCard.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductColorSelector.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductWidthSelector.tsx
  - src/components/product/ProductDetailHeaderMeta.tsx
  - src/styles/global.scss
  - panda.config.ts
  - src/stories/components/common/atoms/Typography/Typography.stories.tsx
  - src/stories/features/catalog/SearchResults.Mobile.stories.tsx
  - src/components/common/atoms/Button/Button.tsx
  - src/components/common/atoms/Button/Button.type-test.tsx
  - src/components/common/atoms/Button/ButtonDocs.tsx
  - src/stories/components/common/atoms/Button/Button.stories.tsx
  - src/components/mypage/ProfileEditDialogs.tsx
  - src/components/mypage/ProfilePhoneVerification.tsx
  - src/components/common/molecules/SingleActionDialog/SingleActionDialog.tsx
  - src/components/common/atoms/FormField/FormField.tsx
  - src/stories/components/common/molecules/SingleActionDialog/SingleActionDialog.stories.tsx
  - src/stories/components/common/atoms/FormField/FormField.stories.tsx
  - src/components/mypage/ProfilePasswordDialog.tsx
  - src/stories/features/mypage/MyPage.Profile.Mobile.stories.tsx
  - src/components/orders/OrderTrackingHistory.tsx
  - src/components/orders/OrdersDateRange.tsx
  - src/components/orders/ClaimInstructions.tsx
  - src/components/orders/OrderClaimStatus.tsx
  - src/components/orders/OrderDeliveryStatus.tsx
  - src/components/orders/ClaimProductChoice.tsx
  - src/components/orders/ClaimProductQuantity.tsx
  - src/components/orders/ClaimAmountBreakdown.tsx
  - src/components/checkout/CheckoutPaymentMethods.tsx
  - src/components/checkout/CheckoutPaymentMethodNotice.tsx
  - src/components/checkout/CheckoutDeliveryRequestSelect.tsx
  - src/components/checkout/CheckoutDeliveryMessageField.tsx
  - src/components/checkout/CheckoutCompleteHeader.tsx
  - src/components/common/molecules/OrderProductSummary/OrderProductSummary.tsx
  - src/components/orders/OrderDetail.tsx
  - src/components/orders/OrderClaimDetail.tsx
  - src/components/orders/OrdersPage.tsx
  - src/components/orders/order-policy.ts
  - src/components/orders/OrderClaimSheet.tsx
  - src/components/common/molecules/StepIndicator/StepIndicator.tsx
  - src/stories/features/orders/OrdersPage.mobile.stories.tsx
  - src/stories/features/orders/ReturnsPage.stories.tsx
  - src/stories/features/orders/ReturnsPage.mobile.stories.tsx
  - src/components/cart/CartOrderActions.tsx
  - src/components/cart/CartSupportContact.tsx
  - src/components/cart/CartSupportHours.tsx
  - src/components/cart/CartSupportInfo.tsx
  - src/components/cart/CartContent.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductSizeSelector.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductOptionSection.tsx
  - src/stories/components/common/molecules/ProductOptionSelectors/ProductWidthSelector.stories.tsx
  - src/stories/components/common/molecules/ProductOptionSelectors/ProductColorSelector.stories.tsx
  - src/stories/components/common/molecules/ProductOptionSelectors/ProductSizeSelector.stories.tsx
  - src/stories/components/common/molecules/ProductOptionSelectors/ProductOptionSection.stories.tsx
  - src/components/cart/CartOptionWidth.tsx
  - src/components/cart/CartOptionColor.tsx
  - src/components/cart/CartOptionSize.tsx
  - src/components/cart/CartOptionQuantity.tsx
  - src/components/cart/CartProductSection.tsx
  - src/components/cart/CartEmptyState.tsx
  - src/stories/components/common/molecules/OrderProductSummary/OrderProductSummaryContent.stories.tsx
  - src/stories/features/cart/CartPage.mobile.stories.tsx
  - src/stories/features/cart/CartPage.scenarios.tsx
  - src/stories/components/common/atoms/NumberStepper/NumberStepper.stories.tsx
  - src/stories/features/support/SupportPages.Inquiries.Web.stories.tsx
  - src/stories/features/support/SupportPages.Inquiries.Mobile.stories.tsx
  - src/stories/features/support/SupportPages.Notices.Web.stories.tsx
  - src/components/common/layouts/BottomSheet/BottomSheet.tsx
  - src/stories/components/common/layouts/BottomSheet/BottomSheet.stories.tsx
  - src/lib/useScrollPin.ts
  - src/components/common/atoms/FilterTabs/FilterTabs.tsx
  - src/stories/components/common/atoms/FilterTabs/FilterTabs.stories.tsx
  - public/images/icon/lock-keyhole.svg
  - src/components/product/ProductInformation.tsx
  - src/components/product/ProductInquiryLink.tsx
  - src/components/common/atoms/Checkbox/Checkbox.tsx
  - src/components/product/ProductDetailInquiryContent.tsx
  - src/app/products/[id]/productInquiries.ts
  - src/stories/components/common/atoms/Checkbox/Checkbox.stories.tsx
  - src/stories/components/common/organisms/InquiryBoard/InquiryBoard.stories.tsx
  - src/stories/components/common/atoms/DescriptionList/DescriptionList.stories.tsx
  - src/components/product/ProductDetailNoticeTable.tsx
  - src/components/product/ProductSpecificationHelp.tsx
  - src/stories/features/product/ProductTechSpecs.stories.tsx
  - src/app/products/[id]/productDetailPresentation.ts
  - src/components/product/ProductTechnicalScale.tsx
  - src/components/product/ProductTechnicalScaleBar.tsx
  - src/components/product/ProductDetailSupportSections.tsx
  - src/components/product/ProductDetailSpecificationList.tsx
  - src/components/product/ProductDetailScrollSpy.tsx
  - src/components/product/ProductDetailReviews.tsx
  - src/components/product/ProductDetailRecommendations.tsx
  - src/components/product/ProductDetailPlaceholder.tsx
  - src/components/product/ProductDetailNavigation.tsx
  - src/components/product/ProductDetailFooter.tsx
  - public/images/products/clifton-11-gtx/feature-upper.png
  - public/images/products/clifton-11-gtx/feature-detail.png
  - public/images/products/clifton-11-gtx/feature-cushioning.png
  - src/components/product/ProductDetailGallery.tsx
  - src/components/product/ProductDetailGrid.tsx
  - src/components/product/ProductDetailHeaderActions.tsx
  - src/components/product/ProductDetailMedia.tsx
  - src/components/product/ProductDetailRecommend.tsx
  - src/components/product/ProductTechSpecs.tsx
  - src/components/product/ProductDetailEditorial.tsx
  - src/components/product/ProductDetailSections.tsx
  - src/components/common/layouts/ContentLayout/ContentLayout.tsx
  - src/components/home/HomeExploreSection.tsx
  - src/stories/components/common/atoms/NotificationIcon/NotificationIcon.stories.tsx
  - src/stories/components/common/molecules/MainContentCard/MainContentCard.stories.tsx
  - AGENTS.md
  - .storybook/main.ts
  - src/app/screen-index/_components/IaStructurePage.tsx
  - src/stories/features/mypage/MyPage.Wishlist.Mobile.stories.tsx
  - src/stories/features/catalog/SearchResults.WEB.stories.tsx
  - .storybook/preview.ts
  - src/stories/features/support/SupportPages.scenarios.tsx
  - src/stories/features/support/SupportPages.MemberBenefits.Mobile.stories.tsx
  - src/app/support/notices/page.tsx
  - src/components/notices/NoticesList.tsx
  - src/app/support/notices/[id]/page.tsx
  - src/app/support/inquiries/page.tsx
  - src/components/support/InquiryCautions.tsx
  - src/components/support/InquiryEmptyState.tsx
  - src/components/support/InquiryQuestion.tsx
  - src/components/support/InquiryAnswer.tsx
  - src/components/support/InquiryListItem.tsx
  - src/components/support/InquiryReadAttachments.tsx
  - src/components/support/InquiryAttachmentPreview.tsx
  - src/stories/features/support/SupportPages.NoticeDetail.Web.stories.tsx
  - src/app/support/faq/page.tsx
  - src/app/support/page.tsx
  - src/components/support/SupportContacts.tsx
  - src/components/support/SupportContactCard.tsx
  - src/stories/features/support/SupportPages.stories.tsx
  - src/stories/features/support/SupportPages.CustomerCenter.Mobile.stories.tsx
  - src/components/common/molecules/AmountRow/AmountRow.tsx
  - src/components/common/molecules/FormActionGroup/FormActionGroup.tsx
  - src/components/common/molecules/SocialAuthButton/SocialAuthButton.tsx
  - src/components/mypage/AddressEditor.tsx
  - src/components/mypage/AddressList.tsx
  - src/components/mypage/ProfileField.tsx
  - src/types/mypage-address.types.ts
  - src/components/product/ProductSupportTextLink.tsx
  - src/stories/components/common/molecules/AmountRow/AmountRow.stories.tsx
  - src/stories/components/common/molecules/FormActionGroup/FormActionGroup.stories.tsx
  - src/stories/components/common/molecules/SocialAuthButton/SocialAuthButton.stories.tsx
  - src/stories/components/common/organisms/OrderRecommendations/OrderRecommendations.stories.tsx
  - src/components/common/atoms/Card/Card.tsx
  - src/components/common/atoms/DataTable/DataTable.tsx
  - src/components/common/atoms/EmptyState/EmptyState.tsx
  - src/components/common/atoms/TextInput/TextInput.tsx
  - src/components/common/molecules/HomeCarouselSection/HomeCarouselSection.tsx
  - src/components/common/organisms/Address/AddressFields.tsx
  - src/components/common/organisms/EmailAddressFields/EmailAddressFields.tsx
  - src/components/common/organisms/OrderRecommendations/OrderRecommendations.tsx
  - src/app/signup/page.tsx
  - src/components/checkout/CheckoutComplete.tsx
  - src/components/checkout/CheckoutDiscountSummary.tsx
  - src/app/checkout/checkout-coupons.ts
  - src/stories/features/checkout/CheckoutPage.scenarios.tsx
  - src/components/checkout/CheckoutRecipientFields.tsx
  - src/components/checkout/CheckoutSavedAddress.tsx
  - src/components/checkout/CheckoutShippingInput.tsx
  - src/components/home/HomeCategorySection.tsx
  - src/components/home/HomeShoeFinderSection.tsx
  - src/components/login/LoginActions.tsx
  - src/app/mypage/addresses/page.tsx
  - src/app/mypage/rewards/page.tsx
  - src/components/product/ProductAfterSalesContacts.tsx
  - src/components/product/ProductDetailShippingGuide.tsx
  - src/components/product/ProductSupportContact.tsx
  - src/components/run-club/RunClubFilters.tsx
  - src/components/signup-registration/RegistrationField.tsx
  - src/components/support/InquiryFormActions.tsx
  - src/stories/components/common/atoms/TextInput/TextInput.stories.tsx
  - src/stories/components/common/organisms/Search/SearchOverlay.stories.tsx
  - src/components/size-guide/SizeGuideMeasurementMethod.tsx
  - src/components/size-guide/SizeGuideMeasurementImage.tsx
  - src/components/size-guide/SizeGuideMeasurementInstructions.tsx
  - src/components/size-guide/SizeGuideChart.tsx
  - src/components/size-guide/SizeGuideChoiceGroup.tsx
  - src/components/common/atoms/SegmentedControl/SegmentedControl.tsx
  - src/app/support/support.navigation.ts
  - src/stories/components/common/atoms/DataTable/DataTable.stories.tsx
  - src/stories/components/common/atoms/SegmentedControl/SegmentedControl.stories.tsx
  - src/stories/components/common/atoms/Typography/Typography.ChoiceLabels.stories.tsx
  - src/app/support/size-guide/page.tsx
  - src/app/support/size-guide/_components/SizeGuidePanel.tsx
  - src/components/size-guide/SizeGuideMeasurements.tsx
  - src/app/support/size-guide/size-guide.data.ts
  - src/components/common/molecules/SupportTabs/SupportTabs.tsx
  - src/data/footerData.ts
  - src/components/product/ProductVariantSelectors.tsx
  - src/components/product/ProductSizeSelector.tsx
  - src/components/common/atoms/Wishlist/Wishlist.tsx
  - src/components/cart/CartSelectionBar.tsx
  - src/components/cart/CartProductList.tsx
  - src/components/cart/CartOptionsContent.tsx
  - src/components/checkout/CheckoutForm.tsx
  - src/components/checkout/CheckoutContent.tsx
  - src/components/checkout/CheckoutPayment.tsx
  - src/stories/components/common/molecules/OrderProductSummary/OrderProductSummary.stories.tsx
  - src/stories/components/common/molecules/ProductOptionList/ProductOptionList.stories.tsx
  - src/stories/components/common/atoms/Wishlist/Wishlist.stories.tsx
  - src/components/common/atoms/IconButton/IconButton.tsx
  - src/components/common/atoms/Icon/Icon.tsx
  - src/components/cart/CartItemRow.tsx
  - src/components/cart/CartOptionsDialog.tsx
  - src/components/checkout/CheckoutProductList.tsx
  - src/components/home/HomeBestSellerSection.tsx
  - src/stories/features/find-account/FindAccountPage.scenarios.tsx
  - src/app/login/page.tsx
  - src/app/screen-index/productListingIaRoute.ts
  - src/data/megaMenu.ts
  - src/stories/components/common/atoms/Divider/Divider.stories.tsx
  - src/components/terms/TermsDocument.tsx
  - src/components/terms/TermsDateSelect.tsx
  - src/components/common/atoms/Divider/Divider.tsx
  - src/components/notices/NoticeContent.tsx
  - okf/architecture/support-design.md
  - src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx
  - okf/architecture/storefront-design.md
  - src/components/run-club/RunClubSessionCardContent.tsx
  - src/components/run-club/RunClubSessionCardImage.tsx
  - src/components/support/ProductReturnsPanel.tsx
  - src/components/support/ReturnCautionsPanel.tsx
  - src/components/support/ShippingGuidePanel.tsx
  - src/components/support/ShippingReturnsGuide.tsx
  - src/components/product/ProductAfterSalesQuestions.tsx
  - src/components/product/ProductAfterSalesProcess.tsx
  - src/components/mypage/MyPageBenefitItem.tsx
  - src/components/support/InquiryAttachmentHelp.tsx
  - src/components/support/InquiryAttachmentList.tsx
  - src/app/mypage/orders/_components/OrdersPage.tsx
  - src/components/common/molecules/SectionHeading/SectionHeading.tsx
  - src/components/mypage/MyPageMenuItem.tsx
  - src/components/checkout/CheckoutAgreement.tsx
  - src/app/mypage/coupons/page.tsx
  - src/app/mypage/mypage-home-data.ts
  - src/components/mypage/MyPageMenuSection.tsx
  - src/components/mypage/MyPageOrderTile.tsx
  - src/components/mypage/MyPageRecentOrders.tsx
  - src/components/mypage/MyPageBenefits.tsx
  - src/components/mypage/MyPageMembership.tsx
  - src/components/mypage/MyPageOverviewProfile.tsx
  - src/shared/Mockup/signup/SignupTermsStep.tsx
  - src/shared/Mockup/signup/SignupTermsAgreements.tsx
  - src/components/common/layouts/SidebarColumns/SidebarColumns.tsx
  - src/components/common/layouts/SidebarNavigationLayout/SidebarNavigationLayout.tsx
  - src/components/common/atoms/LoadMoreButton/LoadMoreButton.tsx
  - src/stories/components/common/atoms/LoadMoreButton/LoadMoreButton.stories.tsx
  - src/components/catalog/product-listing/filterProducts.ts
  - src/components/common/atoms/Badge/PromotionBadge.tsx
  - .codex/skills/component-reusability/references/content-sections.md
  - src/stories/components/common/molecules/ContentHeader/ContentHeader.stories.tsx
  - src/stories/components/common/layouts/ContentSection/ContentSection.stories.tsx
  - src/components/common/molecules/ContactCard/ContactCard.tsx
  - src/components/product/ProductSupportLink.tsx
  - src/stories/features/login/LoginPage.stories.tsx
  - src/stories/features/login/LoginPage.mobile.stories.tsx
  - src/stories/features/login/LoginPage.scenarios.tsx
  - src/components/phone-verification/PhoneVerificationDialogs.tsx
  - src/components/common/layouts/ContentSection/ContentSection.tsx
  - src/components/common/molecules/ContentHeader/ContentHeader.tsx
  - src/components/find-account/FindAccountIdentityFields.tsx
  - src/components/find-account/FindAccountCodeFields.tsx
  - src/components/support/InquiryMessageFields.tsx
  - src/components/common/molecules/FormFields/BirthDateField.tsx
  - src/components/common/molecules/FormFields/CharacterCount.tsx
  - src/components/common/molecules/FormFields/EmailField.tsx
  - src/components/common/molecules/FormFields/NameField.tsx
  - src/components/common/molecules/FormFields/PasswordField.tsx
  - src/components/common/molecules/FormFields/PhoneNumberField.tsx
  - src/components/common/molecules/FormFields/PreferenceField.tsx
  - src/components/common/molecules/FormFields/TextareaField.tsx
  - src/components/common/molecules/FormFields/TextFormField.tsx
  - src/components/common/molecules/FormFields/VerificationCodeField.tsx
  - src/components/common/molecules/FormFields/VerificationCountdown.tsx
  - src/stories/components/common/molecules/FormFields/FormFields.stories.tsx
  - .codex/skills/component-reusability/references/form-fields.md
  - src/components/signup-registration/RegistrationContent.tsx
  - src/stories/components/common/atoms/Collapsible/Collapsible.stories.tsx
  - src/app/cart/cart-item.ts
  - src/components/common/molecules/OrderActionBar/OrderActionBar.tsx
  - src/stories/components/common/molecules/OrderActionBar/OrderActionBar.stories.tsx
  - src/stories/components/common/molecules/SupportTabs/SupportTabs.stories.tsx
  - src/components/find-account/PasswordResetField.tsx
  - src/components/find-account/PasswordResetContent.tsx
  - src/app/login/find-account/page.tsx
  - src/components/find-account/FindAccountContent.tsx
  - src/components/login/RememberIdHelp.tsx
  - src/components/common/layouts/AccountFormLayout/AccountFormLayout.tsx
  - src/components/identity-verification/IdentityVerificationContent.tsx
  - src/components/phone-verification/PhoneVerificationContent.tsx
  - src/components/signup/SignupLayout.tsx
  - src/components/signup-registration/RegistrationAdditionalFields.tsx
  - src/components/signup-registration/RegistrationAddressFields.tsx
  - src/app/signup/complete/page.tsx
  - src/components/signup-registration/RegistrationPersonalFields.tsx
  - src/components/signup-registration/RegistrationPreferenceRow.tsx
  - src/components/support/InquiryAttachments.tsx
  - src/app/support/inquiries/new/page.tsx
  - src/app/support/after-sales/page.tsx
  - src/stories/features/forms/form-state-audit/support.scenarios.tsx
  - src/data/searchOverlayData.ts
  - src/components/common/molecules/AccountFormHeader/AccountFormHeader.tsx
  - src/app/support/care/page.tsx
  - src/stories/components/common/molecules/PageActionButton/PageActionButton.stories.tsx
  - src/components/common/molecules/PageActionButton/PageActionButton.tsx
  - src/shared/Mockup/explore/exploreContent.ts
  - src/shared/Mockup/launch-calendar/LaunchCalendarPage.tsx
  - src/app/support/store/page.tsx
  - src/app/support/store/store.data.ts
  - src/shared/Mockup/running-hub/stories/RunningExperienceRouteStory.tsx
  - src/shared/Mockup/explore/ExploreHubPage.tsx
  - src/shared/Mockup/product-detail-sections/SizeGuideTable.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryNotices.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryDeliveryNotice.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryCareNotice.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryAfterSalesNotice.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiry.tsx
  - src/components/mypage/reviews/MyPageReviewsContent.tsx
  - src/components/mypage/reviews/MyPageReviewTabs.tsx
  - src/components/mypage/reviews/MyPageReviewToolbar.tsx
  - src/components/mypage/reviews/MyPageReviewList.tsx
  - src/components/mypage/reviews/MyPageReviewItem.tsx
  - src/components/mypage/reviews/MyPageReviewLoadMore.tsx
  - src/app/mypage/reviews/reviews.types.ts
  - src/components/common/organisms/MyPage/ReviewEditor.tsx
  - src/components/common/organisms/MyPage/ReviewList.tsx
  - src/components/common/organisms/MyPage/ReviewListToolbar.tsx
  - src/components/common/organisms/MyPage/ReviewStatusTabs.tsx
  - src/components/common/organisms/MyPage/ReviewManager.types.ts
  - src/shared/Mockup/shoe-finder/ShoeFinderPage.tsx
  - src/components/common/atoms/RatingStars/RatingStars.tsx
  - src/components/common/organisms/MyPage/ReviewManager.tsx
  - src/components/mypage/MyPageReviewDialog.tsx
  - src/app/mypage/reviews/page.tsx
  - src/stories/components/common/atoms/RatingStars/RatingStarsSelection.stories.tsx
  - src/shared/Mockup/running-profile/RunningProfilePage.tsx
  - src/shared/Mockup/running-profile/RunningProfileContent.tsx
  - src/shared/Mockup/running-profile/ProfileQuestionGroup.tsx
  - src/shared/Mockup/running-profile/running-profile.data.ts
  - src/app/mypage/mypage.data.ts
  - src/stories/features/mypage/MyPageRouteStory.tsx
  - src/stories/features/Mockup/running-profile/ProfileQuestionGroup.stories.tsx
  - src/stories/components/common/molecules/MyPage/ProfileQuestionGroup.stories.tsx
  - src/components/common/molecules/ProductCompareButton/ProductCompareButton.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryToolbar.tsx
  - src/app/collection/[id]/page.tsx
  - src/components/not-found/NotFoundPage.tsx
  - src/stories/features/not-found/NotFoundPage.stories.tsx
  - src/app/cart/page.tsx
  - src/components/checkout/CheckoutShipping.tsx
  - src/app/checkout/_components/CheckoutShipping.tsx
  - src/app/checkout/_components/CheckoutForm.tsx
  - src/app/checkout/_components/CheckoutLayout.tsx
  - src/components/orders/OrderPageLayout.tsx
  - src/app/cart/preview-empty/page.tsx
  - src/stories/features/cart/CartPage.scenarios.tsx
  - src/app/checkout/_components/CheckoutDiscountSummary.tsx
  - src/app/checkout/_components/CheckoutComplete.tsx
  - src/app/checkout/_components/CheckoutStatePreview.tsx
  - src/context/CheckoutContext.ts
  - src/stories/features/binding/Binding.stories.tsx
  - src/stories/features/binding/DesignBinding.stories.tsx
  - src/components/checkout/CheckoutShippingForm.tsx
  - src/components/checkout/CheckoutAddressFields.tsx
  - src/components/checkout/CheckoutDeliveryRequest.tsx
  - src/components/checkout/CheckoutPaymentNotice.tsx
  - src/components/cart/CartDialogs.tsx
  - src/components/cart/CartLimitDialog.tsx
  - src/components/checkout/CheckoutSummary.tsx
  - src/stories/features/cart/CartPage.stories.tsx
  - src/stories/features/forms/form-state-audit/account.scenarios.tsx
  - src/stories/features/forms/form-state-audit/controls.scenarios.tsx
  - src/stories/features/forms/form-state-audit/enterAddress.ts
  - src/stories/features/forms/form-state-audit/MO.Expired.stories.tsx
  - src/stories/features/forms/form-state-audit/MO.Inheritance.stories.tsx
  - src/stories/features/forms/form-state-audit/MO.Validation.stories.tsx
  - src/stories/features/forms/form-state-audit/mypage.scenarios.tsx
  - src/stories/features/forms/form-state-audit/PC.Expired.stories.tsx
  - src/stories/features/forms/form-state-audit/PC.Inheritance.stories.tsx
  - src/stories/features/forms/form-state-audit/PC.Validation.stories.tsx
  - src/stories/features/forms/form-state-audit/product.scenarios.tsx
  - src/stories/features/forms/form-state-audit/shared.tsx
  - src/components/common/layouts/OrderPageLayout/OrderPageLayout.tsx
  - src/components/common/layouts/AccountPageLayout/AccountPageLayout.tsx
  - src/components/signup-terms/SignupTermsAgreementList.tsx
  - src/components/phone-verification/PhoneVerificationAgreements.tsx
  - src/components/phone-verification/PhoneInformationFields.tsx
  - src/components/phone-verification/VerificationCodeFields.tsx
  - src/components/phone-verification/phone-verification.types.ts
  - src/components/signup-registration/RegistrationEmailFields.tsx
  - src/app/signup/information/registration.types.ts
  - src/stories/utils/assertAccountFormLayout.ts
  - src/components/common/organisms/Search/SearchCategorySelect.tsx
  - .codex/skills/component-reusability/SKILL.md
  - src/components/common/atoms/ToggleButton/ToggleButton.tsx
  - src/components/common/atoms/IconButton/IconButtonDocs.tsx
  - src/components/common/molecules/Breadcrumb/Breadcrumb.tsx
  - src/components/common/molecules/CompareBar/CompareBar.tsx
  - src/components/common/organisms/Account/AccountDataList.tsx
  - src/app/mypage/referral/page.tsx
  - src/components/common/molecules/MyPage/PersonalizationCard.tsx
  - src/components/common/molecules/MyPage/ProfileQuestionGroup.tsx
  - src/components/common/molecules/ProductOptionList/ProductOptionList.tsx
  - src/components/common/organisms/Member/MemberHero.tsx
  - src/components/common/organisms/MyPage/QuickLinkGrid.tsx
  - src/shared/Mockup/product-detail-sections/ProductInformation.tsx
  - src/shared/Mockup/product-detail-sections/ProductInquiryNoticeSection.tsx
  - src/shared/Mockup/product-detail-sections/ReviewGalleryModal.tsx
  - src/components/common/organisms/Product/ProductGallery/ProductGallery.tsx
  - src/components/common/organisms/Search/SearchCollectionLinks.tsx
  - src/components/common/organisms/Search/SearchHeader.tsx
  - src/shared/Mockup/signup/SignupCompleteStep.tsx
  - src/shared/Mockup/explore/ExploreDetailPage.tsx
  - src/components/explore/ExploreHubPage.tsx
  - src/components/explore/ShoeFinderPage.tsx
  - src/components/launch-calendar/LaunchCalendarPage.tsx
  - src/shared/Mockup/running-hub/RunningExperiencePage.tsx
  - src/components/screen-index/DesignGuideColor.tsx
  - src/components/screen-index/DesignGuideTypography.tsx
  - src/app/support/terms/page.tsx
  - src/lib/emailValidation.ts
  - src/lib/passwordValidation.ts
  - src/components/common/atoms/Dropdown/Dropdown.tsx
  - src/components/common/atoms/EmailSignupField/EmailSignupField.tsx
  - src/components/common/atoms/NumberStepper/NumberStepper.tsx
  - src/components/common/atoms/Radio/Radio.tsx
  - src/components/common/atoms/Select/Select.tsx
  - src/components/common/molecules/SizeSelector/SizeSelector.tsx
  - src/components/common/molecules/Terms/Terms.tsx
  - src/shared/Mockup/signup/SignupDetailsStep.tsx
  - src/app/signup/information/page.tsx
  - src/app/signup/terms/page.tsx
  - src/stories/features/phone-verification/PhoneVerificationPage.stories.tsx
  - src/components/common/atoms/StatusMessage/StatusMessage.tsx
  - src/stories/components/common/atoms/StatusMessage/StatusMessage.stories.tsx
  - src/components/product/ProductColorSelector.tsx
  - src/stories/features/product/ProductColorSelector.stories.tsx
  - src/stories/components/common/molecules/ProductCard/ProductCard.stories.tsx
  - src/stories/components/common/molecules/ProductPrice/ProductPrice.stories.tsx
  - src/hooks/usePhoneVerification.ts
  - src/components/signup-registration/MarketingConsentSummaryModal.tsx
  - src/components/common/molecules/ConfirmDialog/ConfirmDialog.tsx
  - src/app/signup/verify/phone/page.tsx
  - src/app/mypage/page.tsx
  - src/stories/components/common/molecules/ConfirmDialog/ConfirmDialog.stories.tsx
  - src/stories/components/common/organisms/Account/AlreadyRegisteredModal.stories.tsx
  - src/stories/components/common/organisms/Account/LogoutDialog.stories.tsx
  - src/stories/components/common/organisms/Account/MarketingConsentSummaryModal.stories.tsx
  - src/stories/components/common/organisms/Address/AddressSearchModal.stories.tsx
  - src/stories/components/common/organisms/Terms/TermsDialog.stories.tsx
  - src/components/phone-verification/PhoneVerificationDetailDialog.tsx
  - src/components/mypage/MyPageWithdrawalCompleteDialog.tsx
  - src/components/mypage/MyPageWithdrawalDialog.tsx
  - src/components/mypage/MyPageAddressDeleteDialog.tsx
  - src/stories/features/signup-registration/RegistrationPage.stories.tsx
  - src/components/product/ProductDetailSupport.tsx
  - src/components/run-club/RunClubApplicationNotice.tsx
  - src/components/find-account/PasswordResetCompleteModal.tsx
  - src/components/product/ProductDetailViewerGallery.tsx
  - src/components/run-club/RunClubEmptyState.tsx
  - src/components/product/ProductVariantAction.tsx
  - src/components/product/ProductDetailSupportRegion.tsx
  - src/components/product/ProductDetailReturnPrecautions.tsx
  - src/components/product/ProductDetailReturnGuide.tsx
  - src/components/product/ProductDetailDeliverySupport.tsx
  - src/components/product/ProductDetailDeliverySection.tsx
  - src/components/mypage/MyPageRestockList.tsx
  - src/components/mypage/MyPageRestockCancelDialog.tsx
  - src/components/run-club/RunClubSessionPoster.tsx
  - src/components/run-club/RunClubSessionGuideContent.tsx
  - src/components/product/ProductVariantSection.tsx
  - src/components/product/ProductDetailImageViewer.tsx
  - src/components/product/ProductDetailDeliveryContent.tsx
  - src/components/mypage/MyPageProductHistoryNote.tsx
  - src/components/mypage/MyPageProductHistoryHeading.tsx
  - src/components/mypage/MyPageProductHistoryGrid.tsx
  - src/app/mypage/_components/MyPageProductHistory.tsx
  - src/app/mypage/_components/MyPageFrame.tsx
  - src/components/mypage/MyPageBreadcrumbs.tsx
  - src/components/locales/LocalesHeading.tsx
  - src/components/locales/LocaleRegionHeading.tsx
  - src/components/locales/LocaleCountryList.tsx
  - src/components/catalog/product-listing/ProductSortDropdown.tsx
  - src/components/product/ProductDetailBody.tsx
  - src/stories/features/run-club/RunClubDetail.stories.tsx
  - src/stories/features/run-club/RunClubPreview.tsx
  - src/stories/components/common/molecules/HomeCarouselSection/HomeCarouselSection.stories.tsx
  - src/app/homeCarouselPreview.ts
  - src/components/common/molecules/Carousel/Carousel.tsx
  - src/components/common/molecules/Carousel/CarouselContext.ts
  - src/components/common/molecules/Carousel/CarouselViewport.tsx
  - src/components/common/molecules/Carousel/CarouselPagination.tsx
  - src/components/common/molecules/Carousel/CarouselControls.tsx
  - src/data/headerPromotionData.ts
  - src/components/mypage/RunningProfileContent.tsx
  - src/components/run-club/RunClubDetailLayout.tsx
  - src/components/run-club/RunClubSessionImage.tsx
  - src/components/run-club/RunClubRecommendations.tsx
  - src/components/run-club/RunClubPage.tsx
  - src/components/run-club/RunClubApplyButton.tsx
  - src/app/running/run-club/[sessionId]/page.tsx
  - src/components/run-club/RunClubFacts.tsx
  - src/components/run-club/RunClubHeader.tsx
  - src/components/run-club/RunClubHistoryLink.tsx
  - src/components/run-club/RunClubSessionCard.tsx
  - src/components/run-club/RunClubSessionGuide.tsx
  - src/components/run-club/RunClubSessionNotes.tsx
  - src/stories/features/mypage/MyPageRoutePreview.tsx
  - src/app/screen-index/storybookLinks.ts
  - src/stories/features/run-club/RunClub.stories.tsx
  - src/components/common/atoms/Pagination/Pagination.tsx
  - src/app/login/account-locked/complete/page.tsx
  - src/components/catalog/ProductListingResults.tsx
  - src/components/find-account/IdConfirmationModal.tsx
  - src/components/product/ProductDetailAfterSalesContent.tsx
  - src/components/run-club/RunClubLayout.tsx
  - src/components/run-club/RunClubResults.tsx
  - src/app/support/member-benefits/page.tsx
  - src/app/support/faq/faq.data.ts
  - src/components/common/molecules/SearchField/SearchField.tsx
  - src/stories/components/common/organisms/Faq/FaqList.stories.tsx
  - src/stories/components/common/molecules/SearchField/SearchField.stories.tsx
  - src/stories/components/common/organisms/Layout/SiteHeader/MegaMenuAD.stories.tsx
  - src/stories/components/common/atoms/Accordion/Accordion.stories.tsx
  - src/icons/fontAwesome.ts
  - src/icons/iconAssets.ts
  - src/stories/components/common/atoms/Icon/Icon.stories.tsx
  - public/images/icon/unlock-keyhole.svg
  - public/images/icon/membership.svg
  - src/stories/components/common/organisms/Navigation/MenuDrawer/MenuDrawer.stories.tsx
  - src/components/run-club/RunClubBadge.tsx
  - src/app/locales/page.tsx
  - src/components/locales/LocalesLayout.tsx
  - src/components/locales/LocaleRegionSection.tsx
  - src/app/locales/locales.data.ts
  - src/app/login/find-account/password-reset/page.tsx
  - src/lib/passwordValidation.ts
  - src/lib/phoneNumber.ts
  - src/app/login/account-locked/page.tsx
  - src/components/account-locked/AccountLockedContent.tsx
  - src/stories/features/locales/LocalesPage.stories.tsx
  - src/stories/features/find-account/PasswordResetPage.stories.tsx
  - src/stories/features/account-locked/AccountLockedPage.stories.tsx
  - src/components/common/atoms/RatingInput/RatingInput.tsx
  - src/components/common/atoms/DescriptionList/DescriptionList.tsx
  - src/components/common/molecules/ModalDialog/ModalDialog.tsx
  - src/stories/components/common/atoms/RatingInput/RatingInput.stories.tsx
  - src/stories/components/common/organisms/MyPage/ReviewManager.stories.tsx
  - src/stories/components/common/molecules/ModalDialog/ModalDialog.stories.tsx
  - src/stories/features/Mockup/signup/SignupSteps.stories.tsx
  - src/components/product/ProductDetailLayout.tsx
  - src/components/product/ProductWidthSelector.tsx
  - src/components/signup-terms/SignupTermsDetail.tsx
  - src/components/signup-terms/SignupTermsContent.tsx
  - src/components/signup-terms/PreviousTermsPicker.tsx
  - src/components/mypage/RunningProfilePage.tsx
  - src/components/run-club/RunClubSessionHero.tsx
  - src/stories/features/signup/SignupPage.stories.tsx
  - src/stories/features/signup-terms/SignupTermsPage.stories.tsx
  - src/stories/features/signup-registration/MarketingConsentSummaryModal.stories.tsx
  - src/stories/features/identity-verification/IdentityVerificationPage.stories.tsx
  - src/stories/features/find-account/FindAccountPage.stories.tsx
  - src/stories/features/find-account/IdConfirmationModal.stories.tsx
  - src/stories/features/find-account/PasswordResetCompleteModal.stories.tsx
  - src/stories/features/account-locked/AccountUnlockCompletePage.stories.tsx
  - src/stories/features/phone-verification/PhoneVerificationPage.scenarios.tsx
  - src/stories/features/phone-verification/PhoneVerificationPage.mobile.stories.tsx
  - src/stories/features/login/AccountUnlockVerification.stories.tsx
  - src/stories/features/login/AccountUnlockVerification.mobile.stories.tsx
  - src/stories/features/identity-verification/IdentityVerificationPage.scenarios.tsx
  - src/stories/features/mypage/MyPage.stories.tsx
  - src/components/login/LoginContent.tsx
  - src/components/login/LoginLayout.tsx
  - src/components/login/LoginForm.tsx
  - src/components/login/LoginMembership.tsx
  - src/app/checkout/page.tsx
  - src/components/checkout/CheckoutLayout.tsx
  - src/app/checkout/checkout-summary.ts
  - src/stories/features/checkout/CheckoutPage.stories.tsx
  - src/stories/components/common/organisms/Layout/SiteHeader/SiteHeader.stories.tsx
  - src/shared/Mockup/product-detail-sections/ProductReviews.tsx
  - src/shared/Mockup/product-detail-sections/ProductDetailSections.tsx
  - src/stories/components/common/layouts/AppLayout/AppLayout.stories.tsx
  - src/stories/features/Mockup/product-detail-sections/ProductDetailSections.stories.tsx
  - src\shared\features\checkout\CheckoutProductList.tsx
  - src\shared\features\checkout\CheckoutDiscountSummary.tsx
  - src\shared\features\checkout\CouponProductItem.tsx
  - src\shared\features\checkout\CartCouponOptions.tsx
  - src\shared\features\checkout\CouponAmountSummary.tsx
  - src\shared\features\find-account\FindAccountIdentityFields.tsx
  - src\shared\features\find-account\FindAccountCodeFields.tsx
  - src\shared\features\identity-verification\VerificationMethodCard.tsx
  - src\shared\features\mypage\reviews\MyPageReviewSort.tsx
  - src\shared\features\mypage\reviews\MyPageReviewCount.tsx
  - src\shared\features\phone-verification\PhoneVerificationForm.tsx
  - src\shared\features\product\ProductSupportContact.tsx
  - src\shared\features\product\ProductSupportLink.tsx
  - src\shared\features\notices\NoticeHeading.tsx
  - src\shared\features\notices\NoticeContent.tsx
  - src\shared\features\notices\NoticesList.tsx
  - src\shared\features\support\InquiryCustomerInfo.tsx
  - src\shared\features\support\InquiryCategoryFields.tsx
  - src\shared\features\support\InquiryMessageFields.tsx
  - src\shared\features\support\InquiryFormActions.tsx
  - src\shared\features\support\InquiryEmptyState.tsx
  - src\shared\features\support\InquiryQuestion.tsx
  - src\shared\features\support\InquiryAnswer.tsx
  - src\shared\features\support\InquiryListItem.tsx
  - src\shared\features\support\SupportMileageContent.tsx
  - src\shared\features\support\SupportContacts.tsx
  - src\shared\features\support\SupportHours.tsx
  - src\shared\features\support\SupportNotices.tsx
  - src\shared\features\support\SupportFaq.tsx
  - src/shared/Mockup/teamwear/TeamwearPage.tsx
  - src/stories/features/Mockup/teamwear/TeamwearPage.stories.tsx
  - src/lib/validation.ts
  - src/components/signup-registration/RegistrationIdFields.tsx
  - src/stories/features/signup-registration/RegistrationPage.scenarios.tsx
  - src/stories/features/signup-registration/RegistrationPage.mobile.stories.tsx
  - src/stories/features/signup-registration/MarketingConsentSummaryModal.scenarios.tsx
  - src/components/support/InquiryOrderProducts.tsx
  - src/app/support/inquiries/new/inquiryOrders.data.ts
  - src/app/support/inquiries/new/order-products/page.tsx
  - src/app/support/inquiries/new/inquiryOrderSelection.storage.ts
  - src/components/product/ProductDetailHeaderTitle.tsx
  - src/components/orders/OrderCardHeader.tsx
  - src/components/orders/OrderClaimGroup.tsx
  - src/components/orders/OrdersLayout.tsx
  - src/components/orders/OrdersListContent.tsx
  - src/components/orders/OrderTrackingDialog.tsx
  - src/components/orders/OrdersFilters.tsx
  - src/stories/features/orders/OrdersPage.stories.tsx
  - src/stories/features/orders/ReturnsPage.stories.tsx
  - src/stories/features/orders/ReturnsPage.mobile.stories.tsx
  - .codex/skills/component-reusability/references/page-ownership.md
  - src/app/support/mileage/page.tsx
  - src/components/common/molecules/MainContentCard.tsx
  - src/components/common/molecules/OrderProductSummary.tsx
  - src/components/common/molecules/ProductOptionList.tsx
  - src/components/common/organisms/OrderRecommendations.tsx
sources:
  - id: orders-design-review
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql
    title: 장바구니·주문·취소·반품 최신 화면 시안
  - id: figma-claim-2182-71235
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2182-71235
    title: '모바일 취소 상세'
  - id: figma-claim-2182-71570
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2182-71570
    title: 'PC 취소 상세'
  - id: figma-claim-2203-74539
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2203-74539
    title: '모바일 반품 상세'
  - id: figma-claim-2203-75405
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2203-75405
    title: 'PC 반품 상세'
  - id: figma-order-detail-mobile-20261103
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2158-12142
    title: '모바일 주문 상세 시안'
  - id: figma-order-detail-desktop-20261103
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2203-92526
    title: 'PC 주문 상세 시안'
  - id: final-product-tiles-pc-20261103
    resource: https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1722-8232
    title: '최종 상품 타일 PC 예시'
  - id: final-product-tiles-mobile-20261103
    resource: https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1679-763
    title: '최종 상품 타일 모바일 예시'
  - id: final-product-tiles-components-20261103
    resource: https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=497-864
    title: '최종 상품 타일 모바일 컴포넌트'
  - id: product-tiles-figma-20261103
    resource: https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=497-774
    title: '상품 타일 디자인 시스템 — 모바일 기본·PC 목록·PC 호버'
  - id: coupons-figma-20261030
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1716-80655
    title: 쿠폰 일반·임직원 PC/MO 시안
  - id: recent-figma-20261030
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2025-149807
    title: '최근 본 상품 PC/MO 목록·빈 목록'
  - id: figma-orders-list-updates
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1482-20706
    title: 'Figma 주문/배송 조회 목록'
  - id: figma-orders-empty
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1423-57168
    title: 'Figma 주문/배송 조회 빈 상태'
  - id: figma-order-detail
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1423-58823
    title: 'Figma 주문 상세'
  - id: figma-order-cancel-detail
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1510-36283
    title: 'Figma 취소 상세'
  - id: figma-order-return-detail
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1527-40225
    title: 'Figma 반품 상세'
  - id: figma-order-tracking
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1653-57244
    title: 'Figma 배송조회 하단 시트'
  - id: figma-orders-lookup-20261102
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2059-162098
    title: 'Figma 주문/배송조회 PC·모바일 목록과 상세'
  - id: figma-order-claim-application-20261102
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2203-76650
    title: 'Figma 주문 취소·환불 신청 PC 모달과 모바일 시트'
  - id: figma-claim-history-20261102
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2134-82959
    title: 'Figma 취소/반품내역 PC 표·모바일 목록·빈 상태'
  - id: base-ui-jsx-audit
    resource: https://base-ui.com/react/overview/quick-start
    title: 'Base UI 공식 카탈로그 (2026-10-15 JSX 스타일 점검)'
  - id: agents-md
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/AGENTS.md
    title: 'AGENTS.md'
  - id: panda-config-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/panda.config.ts
    title: 'panda.config.ts'
  - id: src-shared-styles-global-scss
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/shared/styles/global.scss
    title: 'src/styles/global.scss'
  - id: -storybook-main-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/.storybook/main.ts
    title: '.storybook/main.ts'
  - id: -storybook-preview-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/.storybook/preview.ts
    title: '.storybook/preview.ts'
  - id: -codex-skills-component-reusability-skill-md
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/.codex/skills/component-reusability/SKILL.md
    title: '.codex/skills/component-reusability/SKILL.md'
---

# 컴포넌트와 스타일

## Typography 색상과 별칭 (2027-01-01)

브랜드 파란색은 `tone="blue.100"`을 사용한다. [Typography](../../src/components/common/atoms/Typography.tsx)의 [색상 정의와 Panda 레시피](../../src/components/common/atoms/Typography.tone.ts)를 한 모듈에 두어 이름으로 선택하는 색상의 CSS를 모두 생성한다. 기존 `brand`는 `blue.100`, `red80`은 `red.80`으로 해석한다. `black20`과 `disabled`는 기존 전역 변수를 유지한다. [색상 가이드](../../src/components/screen-index/DesignGuideColor.tsx)에서 `blue.100`, `black.20`, `red.100`, `red.80`을 복사하면 해당 토큰을 그대로 사용한다.

Codex가 2027-01-01 로컬 Chromium에서 등록된 색상 13종의 CSS와 가이드 복사 값 10개의 색상 일치를 확인했다. 별도 렌더링 테스트에서 PC·모바일 모두 `brand`는 #009DFF, `black20`은 #E9EAEB, `disabled`는 #777777, `red80`은 #E10F00이었다. [배지 예시](routing.md#퍼블리싱-가이드-배지-색상-2027-01-01)도 확인했다.

## 베스트와 신상품 카드의 컬러칩 표시 범위 (2027-01-01)

남녀 Best·New는 일반 상품 목록과 같이 `listingCardOptions`와 기본 `hover-image`를 사용한다. PC에서는 카드 전체에 마우스를 올리면 추천 활동을 유지하고 색상 문구만 칩으로 바꾼다. 보조 이미지가 있으면 함께 전환한다. 색상 칩을 선택하면 해당 이미지와 상세 링크를 사용한다.

로컬 Chromium 1440px에서 남녀 Best·New 네 목록의 이미지·상품명·가격·추천 활동·옵션 요약으로 각각 진입해 컬러칩 표시와 이탈 시 요약 복귀를 확인했다. 수정 전후 추천 활동 위치와 카드 높이가 같았다. 남성 Best에서 키보드 포커스와 Escape, 375px 남성 Best·여성 New에서 컬러칩 기본 노출과 터치 선택을 확인했다.

## 모바일 터치 강조색 (2027-01-01)

공통 스타일 `:root`에서 `-webkit-tap-highlight-color: transparent`를 상속시킨다. Chromium 모바일에서 `/products/shoe-1` 버튼·링크·라디오의 계산 색상이 투명하고, Wide를 탭한 뒤 `aria-checked`가 참이 되는 것을 확인했다. 순간적인 강조 효과는 정지 화면에서 명확히 구분되지 않았다.

## 상단 메뉴 강조색 (2027-01-01)

`ShopState.highlightedMenuIds`에 포함된 상단 메뉴 라벨의 `Typography`에 `tone="blue.100"`을 지정한다. 현재 경로, 호버와 키보드 포커스의 밑줄은 기존 상태를 따른다. [상태 전달](state.md#상단-메뉴-강조색-2027-01-01)

## 상품 목록의 크리마 별점 숨김 (2027-01-01)

모든 상품 목록에서 PC와 모바일 모두 평점과 리뷰 개수에 관계없이 크리마 별점 영역을 숨긴다. `ProductCard`는 `review` 슬롯 전체에 `display: none`을 적용한다. 공통 카드 레시피는 카드 내부와 카드 바로 뒤에 삽입되는 `.crema-product-reviews-score`도 숨긴다. 상품 상세의 리뷰 본문과 마이페이지의 작성 리뷰는 적용 대상에서 제외한다.

일반 목록의 `ProductListingPage.renderReview(product)`는 기존 연결을 유지할 수 있다. 상품 코드 매핑, 위젯 초기화와 상품 교체 시 갱신, 실패와 재시도는 연결 소유자가 맡는다. 퍼블리싱 화면은 크리마 스크립트를 호출하지 않는다. 추천 활동의 표시 여부는 `renderReview`의 연결·반환값과 무관하다. 1차 대상 목록은 각 상품의 `activityLabels`를 카드로 전달한다. 미지정 시 `product.use`를 사용하고 빈 배열이면 활동 줄과 해당 간격을 생략한다.

로컬 Chromium PC·모바일에서 일반 목록, 검색, 기획전, Best·New, 관심상품, 최근 본 상품, 홈과 상품 상세 추천 카드에 위젯 대역을 내부와 바로 뒤에 삽입했다. 모두 표시 높이가 0이고 카드 높이는 변하지 않았다. 상품 상세의 독립 리뷰 영역은 계속 표시됐다. 출처는 사용자 요청과 `ProductListingPage.tsx`, `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다.

## 일반 상품 목록의 모바일 리뷰 별점 (2027-01-01)

[공통 별점 숨김 정책](#상품-목록의-크리마-별점-숨김-2027-01-01)을 적용한다. 일반 상품 목록, 검색, 기획전, 남녀 Best·New 및 정렬 바로가기에서 모바일은 추천 활동 아래에 컬러칩을 표시한다. PC의 색상·발볼 요약 설정은 모바일 문구를 추가하지 않는다. 판매가부터 추천 활동까지 8px, 추천 활동부터 컬러칩까지 6px이다. 활동이 없을 때는 판매가와 컬러칩 사이가 6px이다.

## PC 상품 카드의 옵션과 별점 간격 (2027-01-01)

일반 목록·검색·기획전·남녀 Best·New와 정렬 바로가기는 PC에서 추천 활동 아래에 색상 요약을 표시한다. 카드 호버와 키보드 포커스 진입 시 요약과 칩만 같은 그리드 셀에서 교체한다. 판매가에서 첫 옵션까지 12px, 추천 활동에서 요약이나 칩까지 6px이다. 썸네일과 본문 간격은 PC 16px, 모바일 10px이다.

로컬 Chromium에서 [대상 경로](routing.md#상품-목록의-신발-옵션-요약-예시-2026-12-04) 10곳의 PC 1440px·모바일 390px 화면을 비교했다. PC에서 각 표본의 호버 전후 카드 높이와 활동 위치가 같았다. 검색에서 1024·1025·1199·1200px 전환을 확인했다. 일반 목록에 다른 ID의 상품과 리뷰 미연결·대기·0점·4.8점 대역을 교체해 활동 유무, 카드 높이, Escape 포커스 복귀와 모바일 터치 선택을 확인했다. 실제 위젯 요청은 수행하지 않았다.

사용자가 표시한 운영 상품 목록의 36개 위젯을 별도 브라우저에서 임시로 숨겼다. 호파라 2 TS의 별점 16px과 위쪽 flex 간격 8px이 함께 사라져 다음 행이 24px 올라왔다. 상품 그리드의 기본 행 간격은 PC 48px, 모바일 40px이었다.

## 모바일 상품 컬러칩 이미지 (2027-01-01)

사용자 요청에 따라 [ProductOptionList](../../src/components/common/molecules/ProductOptionList.tsx)의 `scroll` 이미지는 [상품 상세 컬러 선택 썸네일](#상품-상세-컬러-선택-썸네일-프레임-2026-12-21)과 같이 너비 100%, 높이 자동으로 가운데 정렬한다. 흰색 34×34px 프레임은 `minmax(0, 1fr)`로 행 높이를 유지하고 넘치는 상하를 균등하게 자른다. 선택·포커스 밑줄은 이미지 위에 표시한다.

[상품 카드](../../src/components/common/molecules/ProductCard/ProductCard.tsx)를 쓰는 모바일 일반 목록, 검색 결과, 남녀 Best·New와 기획전에 적용한다. [PC 미리보기와 장바구니 옵션 변경](#pc-상품-목록과-장바구니-컬러칩-2027-01-01)도 같은 방식으로 자른다. 관심상품과 최근 본 상품은 색상 개수를 텍스트로 표시한다.

2027-01-01 Codex가 로컬 Chromium에서 사용자 제공 640×800px 이미지로 확인했다. 모바일 375px 일반 목록의 이미지가 34×42.5px로 표시되고 위아래가 각각 4.25px씩 잘렸다. 수정 전후 카드 높이는 같았다. 탭 선택과 가로 스크롤, PC 1440px 미리보기, PC·모바일 상품 상세와 장바구니 옵션 변경의 표시 방식도 확인했다.

## PC 상품 목록과 장바구니 컬러칩 (2027-01-01)

사용자 요청에 따라 [상품 옵션 목록](../../src/components/common/molecules/ProductOptionList.tsx)의 `preview`·`cart`와 [장바구니 옵션 변경](../../src/app/cart/_components/CartDialogs.tsx)이 `ProductColorThumbnail`을 공유한다. 흰색 정사각형 안에서 가로를 채우고 원본 비율을 유지한다. 세로로 넘칠 때만 위아래를 균등하게 자른다. 선택 밑줄은 프레임 밖에 두며 [모달 레시피](../../src/components/common/layouts/ModalDialog.recipe.tsx)는 장바구니의 색상 배치, 선택 밑줄과 품절 표시를 관리한다.

2027-01-01 Codex가 로컬 Chromium에서 사용자 제공 640×800px 이미지로 비교했다. PC 1440px 상품 목록은 48px 칸에서 위아래 6px씩, 장바구니는 PC 74px 칸에서 9.25px씩, 모바일 375px 화면의 약 62.19px 칸에서 약 7.77px씩 잘렸다. 행 높이와 선택 밑줄 두께(목록 2.5px, 장바구니 4px)는 그대로였다. 검색, 남녀 Best·New와 기획전 미리보기, 장바구니 신발·의류 색상 선택과 신발 품절 표시를 확인했다.

## 상품 카드 발볼 수 표기 (2027-01-01)

PC의 `ProductVariantSummary`는 색상과 발볼 단어를 각각 대문자로 시작한다. 로컬 일반 목록의 첫 신발 카드는 PC에서 `4 Colors, 3 Widths`를 표시하고 모바일에서는 컬러칩만 표시한다.

## 새 비밀번호 공통 안내 (2026-12-31)

[PasswordHint](../../src/components/common/molecules/FormFields/PasswordHint.tsx)는 [세 화면](routing.md#새-비밀번호-입력-화면-2026-12-31)에서 사용자가 제공한 네 항목을 같은 순서로 표시한다. 영문·숫자·특수문자 조합과 10~20자 길이, 사용 가능한 특수문자 `_ - . ~ ! ^ ( ) [ ]`, 연속·반복 문자 제한, 아이디·개인정보 관련 제한을 안내한다.

[상품 상세의 반품 주의 사항](../../src/app/products/%5Bid%5D/_components/pdp.recipe.tsx)과 같이 `Typography as="ul" variant="b8"`에 `listStyleType: 'disc'`와 `pl: '4'`를 적용한다. 한글은 단어 단위로 줄을 바꾸며 한 줄보다 긴 단어는 줄 안에서 나눈다.

새 비밀번호를 받는 첫 번째 `TextFormField`에만 [안내 컴포넌트](form-fields.md#목록형-필드-안내-2026-12-31)를 전달한다. 오류가 있어도 네 항목을 모두 유지한다. 이 변경은 표시 문구에 한정한다. [기존 입력 검증](../../src/lib/passwordValidation.ts)은 특수문자 허용 목록, 연속·반복 문자, 아이디 및 개인정보 대조를 검사하지 않는다.

Codex가 PC 1280px과 모바일 375px에서 세 화면의 기본·오류 상태 12가지를 확인했다. 네 항목이 원문과 일치하고 원형 불릿으로 표시됐다. 목록은 입력란 또는 오류와 8px, 다음 입력란과 16px 떨어지며 가로로 넘치지 않았다.

## 회원 공통 혜택 문구 (2026-12-23)

[공통 혜택 데이터](../../src/components/membership/rewards-data.ts)의 신규 가입 항목은 고객센터와 마이페이지 모두 ‘신규 가입 5% 쿠폰’으로 표시한다. 분기별 등급 쿠폰과 실제 발급 정책은 변경하지 않았다. 출처는 박규진 기획자의 12.23 퍼블 수정사항 1쪽이다.

`MainContentCard.tsx`의 `imagePill`은 이미지 로드 시 `naturalWidth`와 `naturalHeight`가 같은 양수일 때만 `data-square-image`를 표시한다. 여백은 [Find my HOKA 스타일](home-product-design.md#find-my-hoka-정사각형-이미지-2026-12-23)에서 지정한다.

## 상품 상세 모바일 Top 버튼 위치

상품 상세에 모바일 고정 구매 바가 있을 때 공통 Top 버튼을 바 위로 16px 띄운다. 바 높이 92px과 기기 하단 안전 영역을 기준으로 위치를 정하며 다른 화면과 PC에는 적용하지 않는다. 출처는 사용자 첨부 화면과 `src/components/common/atoms/BackToTop.tsx`, `src/context/ShopShell.recipe.tsx` 작업 트리다.

## 관심상품 하트 색상

공통 `Wishlist`의 선택·미선택 하트에는 검정 `black.100`을 명시해 브라우저 기본 버튼 색상에 영향을 받지 않도록 한다. 출처는 사용자 iOS 화면 제보와 `src/components/common/atoms/Wishlist.tsx` 작업 트리다. iOS 실기기 검증은 별도로 필요하다.

## 상품 카드 상품명 언어별 굵기 (2026-12-18)

상품 카드의 상품명은 영문 500, 한글 700으로 표시하며 혼합 상품명에서도 한글 부분을 구분한다. 판매가의 원 단위는 한글 700이다. 출처는 사용자 브라우저 코멘트와 `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다. Chromium 상품목록 PC·모바일에서 영문과 원의 굵기, 관심상품의 한글 상품명 굵기를 확인했다.

## 모바일 러닝세션 세션안내 행 여백 (2026-12-15)

러닝세션 상세의 세션안내 항목은 모바일 상하 16px 패딩을 사용한다. PC의 상하 18px과 상단 요약의 별도 간격은 유지한다. 출처는 HKIT-3870 사용자 요청과 `RunningSession.recipe.tsx` 작업 트리다. Chromium 390px·1440px에서 체크인 항목의 패딩을 확인했다.

## 모바일 러닝세션 상세 요약 간격 (2026-12-15)

러닝세션 상세 요약은 모바일에서 구분선과 요약 내용의 상하 여백을 24px, 요약 행 사이는 16px로 둔다. 요약과 주변 영역 간격도 24px이며 PC는 기존 설정을 유지한다. 출처는 HKIT-3869 사용자 첨부, `RunningSession.recipe.tsx`와 `RunningSessionSessionContent.tsx` 작업 트리다. Chromium 390px·1440px에서 요약과 주변 영역의 계산 간격을 확인했다.

## 모바일 러닝세션 카드 배지 간격 (2026-12-15)

모바일 러닝세션 카드에서 배지와 제목 영역 사이는 8px이다. 출처는 사용자 브라우저 코멘트와 `RunningSession.recipe.tsx` 작업 트리다.

## 모바일 러닝세션 카드 간격 (2026-12-15)

모바일 러닝세션 목록은 카드 본문 아래 16px과 다음 카드 전 32px을 더해 본문에서 다음 이미지까지 48px을 둔다. 출처는 HKIT-3868 사용자 첨부와 `RunningSession.recipe.tsx` 작업 트리다. Chromium 390px에서 본문 끝과 다음 이미지 시작 사이 48px을 확인했다.

## 모바일 러닝세션 상세 배지 패딩 (2026-12-15)

러닝세션 상세의 모바일 카테고리 배지는 목록과 같이 상하 4px 패딩을 사용한다. 두 화면은 `runClubCategoryBadge`를 공유하며 PC 설정은 유지한다. 출처는 HKIT-3867 사용자 요청과 `RunningSession.recipe.tsx`, `RunningSessionPage.tsx` 작업 트리다. Chromium 390px·1440px에서 목록과 상세 배지의 패딩과 높이를 확인했다.

## 러닝세션 카드 제목과 장소명 말줄임 (2026-12-16)

러닝세션 목록은 한 줄 카드 제목과 가용 너비에 따라 줄을 바꾸는 거리 표시를 사용한다. [레이아웃 규격과 확인 결과](running-session-design.md#러닝세션-카드-제목과-장소명-말줄임-2026-12-16)

## 모바일 러닝세션 목록 배지 패딩 (2026-12-15)

모바일 러닝세션 목록의 Road·Trail 배지는 상하 4px 패딩을 사용한다. PC의 배지 설정은 유지한다. 출처는 HKIT-3866 사용자 첨부, [러닝세션 배지 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), `RunningSessionPage.tsx`와 `RunningSession.recipe.tsx` 작업 트리다. Chromium 390px에서 두 배지의 높이 23px과 상하 4px, 1440px에서 높이 27px을 확인했다.

## 모바일 러닝세션 필터 너비 (2026-12-15)

러닝세션 모바일 필터의 전체·로드 러닝·트레일 러닝 버튼은 각각 58px·87px·100px 너비와 좌우 16px 패딩을 사용한다. PC 버튼 너비는 유지한다. 출처는 사용자 선택 [러닝세션 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 `RunningSession.recipe.tsx` 작업 트리다. Chromium 375px에서 버튼 너비를 확인했다.

## 모바일 러닝세션 소개 간격과 줄바꿈 (2026-12-15)

러닝세션 목록의 모바일 제목과 소개 사이 간격은 16px이며, 소개는 첫 문장 뒤에서 줄을 바꾼다. 출처는 HKIT-3864 사용자 첨부와 `RunningSessionPage.tsx`, `RunningSession.recipe.tsx` 작업 트리다. Chromium 375px에서 간격과 줄바꿈 요소를 확인했다.

## Collaborations 탭과 캐러셀 (2026-12-31)

[등록용 HTML](../../public/bo-html/collaborations.html)의 [Panda 스타일](../../src/styles/collaborationsHtml.ts)에서 미선택 탭은 배경 `#E9EAEB`과 글자 `#4D4D4D`를 사용한다. PC 상품 캐러셀의 비활성 버튼만 배경 `#B3B3B3`과 흰 화살표를 사용한다. [컨텐츠 디자인](https://www.figma.com/design/Evy7zvdqhXMdy79lr4jBbh)의 PC 상품명은 대문자 높이로 자른 12px 텍스트 상자와 버튼 사이가 48px이다. [PBHP-31](https://hokakorea.atlassian.net/browse/PBHP-31)의 별도 요청에 따라 구현에서는 기존 21px 줄 상자와 버튼 사이를 12px에서 40px로 변경했다.

Archive와 모바일 상품은 왼쪽 정렬을 유지하고 스크롤 영역만 본문 캔버스 오른쪽 끝까지 확장한다. PC Archive 카드 폭은 확장 전 3열 기준이고 모바일 카드는 253px이다. BO 본문과 [캐러셀 동작](../../src/components/common/layouts/RegisteredHtml.tsx)은 그대로 사용한다.

2026-12-31 로컬 프로덕션 빌드에서 기본·미리보기 URL의 1920px·375px 화면을 확인했다. PC Archive의 네 번째 카드는 178px, 모바일 Archive와 상품의 두 번째 카드는 각각 90px와 96px 보였다. PC 상품 9개의 간격과 캐러셀 끝의 버튼 상태, 탭 전환, 모바일 터치 스크롤을 확인했다. 1024·1025·1199·1200px 경계와 세로 스크롤바가 있는 1200px에서도 기존 캔버스 폭을 유지했다. 320px에서 기존 문서 너비 322px는 변경 전후 동일하다.

## Collaborations 이미지 링크와 캠페인 상품명 (2026-12-17)

등록용 HTML의 캠페인 사진·상품·Archive 이미지는 링크 없이 표시한다. Panda 규칙은 이미지 크기와 배치를 관리한다. 캠페인 상품명에는 PC 16px·500·21px, 모바일 14px·500·150%, 공통 검정을 적용한다. 출처는 사용자 브라우저 코멘트와 `public/bo-html/collaborations.html`, `src/styles/collaborationsHtml.ts` 작업 트리다. [등록과 연동](routing.md#bo-등록-및-fo-연동-가이드)

## HTML 등록형 이벤트 스타일 (2026-12-21)

2026-12-28에 추가한 [멤버십 소개](../../src/app/events/%5Bslug%5D/_components/MembershipEvent.tsx)는 이벤트 기본 클래스와 전용 Panda 스타일을 조합한다. 공통 `details[data-disclosure]`는 React와 BO HTML에서 같은 방식으로 동작한다. 브라우저가 열림 상태를 관리하고 `eventHtml.ts`가 문구 전환, 닫기 위치, 키보드 포커스와 클릭 영역을 맡는다. 구역별 색상, 구분선, 카드 배치와 글자 크기는 멤버십 화면에 한정한다. [이벤트 퍼블리싱 정책과 검증 기록](event-publishing.md)

[이벤트 레이아웃](../../src/app/events/layout.tsx)은 React 이벤트와 등록형 HTML에 같은 Panda 폰트와 색상 토큰을 제공한다. [공통 이벤트 스타일](../../src/styles/eventHtml.ts)은 `.hoka-event` 아래의 본문 너비, 배경 사진, CTA, 포커스와 해시 이동 여백을 정의한다. [Let’s Fly Korea 전용 스타일](../../src/styles/letsFlyKoreaEvent.ts)은 `event-campaign--lets-fly-korea`에만 적용한다. 두 이벤트의 React 마크업은 [Panda 설정](../../panda.config.ts)의 `staticCss`에 등록한 유틸리티 클래스를 함께 쓴다.

Let’s Fly Korea는 PC·모바일을 구분하는 `picture`에 Next.js의 `getImageProps`와 `Image`를 사용한다. 모바일 혜택 이미지는 최적화한 이미지의 높이 반올림이 카드마다 누적되지 않도록 343:280 비율을 유지한다.

[Let’s Fly Korea 시안](https://www.figma.com/design/5bYPympO8k6BxgLFHumbwP/)의 키비주얼은 PC 1920 × 840px, 모바일 375 × 480px이다. PC는 ‘KV수정’의 배경 사진만 2400 × 1050px WebP로 저장한다. PC 너비 1920px에서 제목 상자는 상단에서 약 157px, 오른쪽 소개 문구는 하단에서 약 147px 떨어진다. 소개 문구의 하단 여백은 키비주얼 너비의 7.65%로 계산해 최소 너비 1200px에서도 사진에 맞춘다.

소개 문구는 PC 사진 오른쪽에 형광 노랑으로, 모바일에서는 사진 아래에 흰색으로 놓는다. [이벤트 레이아웃](../../src/app/events/layout.tsx)이 제공하는 The Future HOKA Mono Regular는 키비주얼의 개장일과 국가 표기에만 사용하며 미리 로드하지 않는다.

| 요소 | PC / 모바일 크기 | 굵기 | 행간 |
| --- | --- | --- | --- |
| 키비주얼 제목 | 150 / 59.59px | Black 900 | 94% |
| 가입·구매 혜택 제목 | 58 / 34px | Black 900 | 100% |
| 혜택 카드 제목 | 32 / 22px | Black 900 | 120% |
| 혜택 카드 설명 | 20 / 16px | Regular 400 | 150% |
| 안내 문구 | 16 / 14px | Regular 400, 강조 Bold 700 | 150% |
| 가입·상품 링크와 알림 버튼 | 16 / 15px | SemiBold 600 | 130% |
| Crew Week 제목 | 78 / 38px | Black 900 | 92% / 96% |
| 날짜 카드 제목 | 30 / 27px | Black 900 | 98% |
| 날짜 | 21 / 20px | Bold 700 | 150% |
| 전체 상품 보러가기 | 24 / 20px | SemiBold 600 | 130% |

PC의 본문 최대 너비는 1532px이다. 가입 혜택은 2열로 표시하고 각 카드 안에 340px 정사각형 이미지와 설명을 나란히 둔다. 구매 혜택은 정사각형 이미지가 있는 3열이다. 모바일은 좌우 여백 16px에 343 × 280px 이미지와 설명을 세로로 배치한다. 44px 고정 탭은 14px/150%로 표시하며 선택 항목은 흰색 Bold 700과 2px 밑줄, 나머지는 #777777 SemiBold 600이다.

Crew Week 날짜 카드는 PC 5열, 모바일 Swiper 캐러셀이다. 모바일은 카드 너비 253px에 간격 16px을 둔다. 초기화 전에는 CSS 스크롤 스냅을 사용하고, 초기화 후에는 Swiper가 간격과 이동을 담당한다. [등록 및 동작 계약](routing.md#html-등록형-이벤트-2026-12-21)

[이벤트 본문](../../src/app/events/%5Bslug%5D/_components/LetsFlyKoreaEvent.tsx)은 카드 목록 아래 72px에 ‘전체 상품 보러가기’를 가운데 정렬한다. 시안의 Pretendard SemiBold(600), 자간 -2%, 밑줄과 강조색 `#E1FF04`를 적용한다. 링크 아래 여백은 PC 140px, 모바일 96px이다.

2026-12-23 [Let’s Fly Korea 시안](https://www.figma.com/design/5bYPympO8k6BxgLFHumbwP/)의 PC 버튼 옵션을 기준으로 신청 완료와 마감에 회색 배경(`#B3B3B3`)과 흰 글자를 적용했다. 모바일도 같은 색상과 기존 크기를 사용한다. React 전환 전 등록 HTML에서 신청·완료·마감이 1920px 화면에서 각각 240×48px, 375px 화면에서 각각 200×44px로 표시되는 것을 확인했다.

PC와 모바일에서 Figma와 개발 화면 스크린샷을 대조하고 이미지 14개의 로딩과 타이포그래피 계산값을 확인했다. 개발 화면 본문 높이는 각각 4595.44px, 5130.14px로 시안과 약 2px 차이다. 320px에서 이벤트 영역은 화면 안에 들어가지만 공통 푸터의 사업자정보확인 링크가 약 2px 넘친다.

React 전환 전후 PC 1920px와 모바일 375px에서 각각 본문 요소 126개의 위치·크기, 글자 크기·굵기·줄높이와 페이지 제목, 문구, 링크를 비교해 일치함을 확인했다. 이미지 14개가 모두 로드됐다. Next.js 이미지 최적화로 사진의 픽셀값에는 차이가 있다. 375px에서 고정 탭·스크롤 연동, 터치로 Day 1~5 이동과 방향키·Home·End를 확인했다. 505px에서 마우스 드래그, 1024px과 1025px 사이에서 캐러셀과 PC 그리드 전환, 1199px과 1200px에서 1200px 캔버스를 확인했다. 세 알림 상태의 문구와 콜백 유무별 버튼 활성 여부는 별도 렌더링으로 확인했다.

본디10 커밍순은 [캠페인 전용 스타일](../../src/styles/bondi10Event.ts)에서 PC 16:9와 모바일 4:5 영상, 타이틀과 혜택 영역을 정의한다. 영문 메인 제목은 PC 80px·모바일 최대 44px, Black 900과 행간 96%다. 혜택 카드는 PC 3열과 모바일 1열이며 PC 60px·모바일 36px 기준의 영문 카드 제목을 Black 900과 행간 96%로 표시한다. [본디10 React 이벤트와 알림 신청](routing.md#본디10-커밍순)

## Collaborations 섹션 탐색 스크롤 (2026-12-11)

`global.scss`의 루트 스크롤 규칙은 Collaborations 본문이 렌더링되고 브라우저의 동작 줄이기 설정이 꺼진 경우에 적용한다. [탐색 동작과 확인 범위](routing.md#hoka-x-collaborations-2026-12-11)

백오피스 HTML 테스트에서는 `src/styles/collaborationsHtml.ts`를 Panda 전역 스타일에 포함한다. 규칙은 `.hoka-bo-collaborations`에 한정하며 기존 영문·한글 텍스트 스타일과 사이트 폰트·색상 토큰을 사용한다. 등록용 HTML은 이 스타일시트를 로드하는 사이트에서 표시한다. [HTML 등록 테스트](routing.md#백오피스-본문-html-등록-테스트)

상품 바로가기는 화면 하단 중앙에 고정하며 모바일 안전 영역을 반영한다. 캡슐형 외곽에 HOKA 기본 버튼 색상과 흰색 화살표를 사용한다. 마우스 오버가 가능하고 동작 줄이기 설정이 꺼져 있으면 180ms 동안 위로 4px 이동한다. 레이블은 PC B4 Medium(16px/500/24px), 모바일 B6 Medium(14px/500/21px)을 사용한다. `data-scroll-target`의 스크롤 여백은 PC에서 사이트 헤더와 고정 탐색 영역을 포함하며 모바일에서는 사이트 헤더 높이를 사용한다. [BO 등록 및 FO 연동 가이드](routing.md#bo-등록-및-fo-연동-가이드)

상품목록 시작점이 뷰포트 하단에 닿으면 바로가기 링크가 180ms에 걸쳐 사라지며, 비활성 상태에서는 포인터나 키보드로 접근할 수 없다. 시작점이 다시 뷰포트 아래로 벗어나면 링크가 나타난다. 동작 줄이기 설정에서는 투명도 전환을 생략한다.

홈 카드 섹션의 타입 계약은 `src/types/component-contracts/app-page.d.ts`에서 각 섹션의 표시 목록과 플랫폼을 받는다. `MainContentCard`에는 섹션이 선택한 단일 이미지 경로를 전달한다. [홈 카드의 플랫폼별 썸네일](home-product-design.md#홈-카드의-플랫폼별-썸네일-2026-12-10).

Find my HOKA의 설명 말줄임과 CTA 하단 여백은 `src/app/_components/home.recipe.tsx`의 `homeStyles.shoeFinderCard`에서 관리한다. `homeStyles.shoeFinderRail`은 가장 높은 카드에 맞춰 캐러셀의 모든 슬라이드를 늘린다. [설명과 하단 여백](home-product-design.md#find-my-hoka-설명과-하단-여백-2026-12-22)

## PC 상품 정렬 표시 옵션 (2026-12-09)

`Dropdown variant="sort"`의 `sortAppearance` 기본값은 `default`다. 기본 트리거는 PC 16px Regular와 18px 화살표, 모바일 14px Regular와 14px 화살표를 사용한다. `compact`는 PC 트리거에 16px Medium, 1.3 줄높이와 11.5 × 5.8px 화살표를 사용한다. 화살표는 1.36px 획과 8px 라벨 간격을 적용하고, 메뉴를 열면 회전한다. 모바일 트리거와 선택 항목은 기존 공통 표시를 사용한다. `compact`는 자체 화살표를 제공하므로 커스텀 `indicator`와 함께 지정하지 않는다. 화살표 크기·색상 override는 지원한다.

PC 일반 상품 목록과 검색 결과가 공유하는 정렬에 `compact`를 지정한다. 검색 결과에도 같은 고객사 표시 규격을 적용한다는 이번 요청의 맥락을 따르며 별도의 검색 시안 수치는 확인하지 않았다. 모바일 상품 정렬은 기존 필터 시트의 Radio를 사용한다. 출처는 HKIT-3781, 사용자 요청, Dropdown·ProductListingPage·Icon 등록과 SVG 작업 트리다. [고객사 PLP 시안](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP) · [공통 정렬 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0).

2026-12-09 Codex가 로컬 Chromium 1440px에서 상품 목록·검색·가이드의 Compact 실측과 마이페이지·가이드의 기본 표시를 확인했다. 상품 목록의 Enter 열기·화살표 회전·Escape 닫기와 포커스 복귀, 검색의 정렬 선택과 검색어 유지, 390px에서 가이드 두 옵션의 기본 모바일 표시와 상품 목록·검색 필터의 정렬 Radio를 확인했다.

## PC 일반 상품 목록 필터 간격 (2026-12-09)

일반 상품 목록의 PC 사이드바에서 필터 섹션 제목의 위아래 패딩과 펼친 옵션 영역의 하단 패딩을 각각 18px로 적용한다. 검색 결과의 PC 사이드바와 모바일 필터 시트는 공통 24px 패딩을 사용한다. [HKIT-3780 본문과 첨부 화면](https://hokakorea.atlassian.net/browse/HKIT-3780) · [plp.recipe.tsx 작업 트리](../../src/components/catalog/plp.recipe.tsx).

로컬 Chromium에서 1408px 상품 목록의 성별 섹션 패딩 18px와 접기 동작, 1408px 검색 결과 및 375px 상품 목록 필터 시트의 성별 섹션 패딩 24px를 확인했다.

## 모바일 상태 화면과 띠배너 높이 (2026-12-14)

`SystemStatusPage`는 모바일 본문 최소 높이를 계산할 때 헤더 높이와 공통 띠배너 변수를 사용한다. Chromium 375×900의 `/preview-not-found`에서 본문 최소 높이 804px을 확인했다. 출처는 `SystemStatusPage.tsx`와 `global.scss` 작업 트리다. [공통 띠배너 규격과 실측](state.md#모바일-공통-상단-띠배너-높이-2026-12-14)

## 남성·여성·키즈 상품 목록 브레드크럼 (2026-12-14)

`productListingMetadata.ts`에서 첫 브레드크럼은 `genderBreadcrumbs`의 `남성`·`여성`·`키즈`를 사용하고, 일반 목록 제목은 별도의 `genderTitleLabels`를 사용한다. 첫 브레드크럼 링크는 `/products?gender=men`, `/products?gender=women`, `/products?gender=kids`를 사용한다. 출처는 사용자 브라우저 코멘트와 작업 트리다.

일반 목록에서 Featured 제목을 조합할 때는 별도의 `genderFeaturedTitleLabels`에 정의된 `남성`·`여성`·`키즈` 접두어를 사용한다.

로컬 개발 서버의 HTML에서 남성·여성·키즈 신발 목록과 남성·여성 Featured Best의 첫 브레드크럼에 한글 레이블과 기존 링크가 표시되는 것을 확인했다.

## PC 일반 상품 목록 제목 간격 (2026-12-09)

일반 상품 목록의 PC 탐색 경로 행과 제목 행 사이, 제목 행과 필터·상품 그리드 시작점 사이를 각각 18px로 맞춘다. [plp.recipe.tsx](../../src/components/catalog/plp.recipe.tsx)의 목록 전용 스타일에서 브레드크럼 외곽 높이를 콘텐츠에 맞춰 하단의 8px를 제거하고, 헤더 내부 간격과 고정 헤더 하단 패딩을 지정한다. 출처는 [HKIT-3778 본문과 첨부 화면](https://hokakorea.atlassian.net/browse/HKIT-3778), 사용자 브라우저 코멘트와 스타일 작업 트리다.

2026-12-09 Codex가 로컬 Chromium의 남성 상품 목록에서 브레드크럼 외곽 하단 여백 때문에 탐색 경로 행에서 제목까지 26px였음을 확인했다. 보정 후 PC 1025px·1200px·1440px에서 탐색 경로 행에서 제목까지와 제목에서 상품 그리드까지를 각각 18px로 측정했다. 모바일 390px·1024px에서는 브레드크럼 외곽에서 제목 행까지 10px, 제목 행에서 상품 그리드까지 62px를 확인했다.

## 모바일 PLP 카테고리 탭 높이 (2026-12-14)

HKIT-3841에 따라 모바일 일반 상품 목록의 카테고리 탭 영역을 46px로 표시한다. `ProductListingPage.tsx`에서 탐색 행과 스크롤 고정 시 레이아웃을 지키는 자리의 높이에 같은 값을 사용한다. 탭 라벨은 기존 14px을 사용한다. 출처는 이슈에 첨부된 규격과 코드 작업 트리다.

Codex가 Chromium에서 신발 375px과 의류 320px의 탭 높이 46px과 글자 크기 14px, 선택 후 URL 반영을 확인했다. 신발 목록에서 스크롤 고정 상태의 높이 46px과 필터 열기도 확인했다.

## 모바일 PLP 브레드크럼 글자 크기 (2026-12-14)

HKIT-3839의 모바일 일반 상품 목록은 브레드크럼 링크와 현재 위치를 13px Medium(500)으로 표시한다. `ProductListingPage.tsx`가 `ContentLayout`에 `catalog` 표현을 전달하고 `Breadcrumb.tsx`는 기존 일반 표현의 간격을 사용한다. 출처는 이슈에 첨부된 13px 규격과 세 파일의 작업 트리다.

Codex가 Chromium에서 신발 375px과 의류 320px의 링크·현재 위치를 13px로 측정했다. 브레드크럼 행 24px, 제목 행과의 간격 10px, 제목 행 32px도 확인했다. 일반 상품 목록 PC 1440px과 Featured 모바일 375px은 14px이었다.

### 일반 상품 목록 브레드크럼 단계별 색상 (2026-12-22)

일반 상품 목록의 `catalog` 브레드크럼은 PC·모바일에서 1·2단계를 검정, 3단계를 회색으로 표시한다. 2단계에 링크가 없거나 2단계가 현재 위치인 경우에도 검정을 사용한다. 출처는 사용자 브라우저 코멘트와 `src/components/common/molecules/Breadcrumb.tsx` 작업 트리다. [HKIT-3900](https://hokakorea.atlassian.net/jira/browse/HKIT-3900)

## 모바일 PLP 브레드크럼과 제목 간격 (2026-12-14)

HKIT-3837의 모바일 일반 상품 목록에서 GNB 하단과 브레드크럼 행 사이 24px, 브레드크럼 행과 제목·필터 행 사이 10px, 제목·필터 행 높이 32px, 제목 행 아래 8px을 적용한다. 제목 행 높이는 후속 사용자 요청을 반영했다. `plp.recipe.tsx`의 상품 목록 레이아웃에서 중복 상단 패딩과 브레드크럼 하단 패딩을 제거하고, `ProductListingPage.tsx`의 모바일 상품 목록 필터 버튼에서 기존 높이 변수를 재정의한다. 출처는 [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 모바일 신발·의류 시안과 작업 트리다.

Codex가 Chromium 320px·375px에서 신발 및 의류 목록의 헤더를 측정했다. 간격은 24px·10px·8px, 제목·필터 행 높이는 32px이었다. 필터 열기와 Escape 닫기를 확인했다. 391px 트레일 러닝과 375px 의류에서 제목·상품 수 묶음과 필터 버튼을 수직 가운데 정렬하고 두 요소의 중심 좌표 차이가 0.01px 미만임을 측정했다. 의류는 로컬 예시 상품 0건 상태에서 확인했다.

## PC 상품 상세 상단 타이포그래피 (2026-12-24)

PC 상품 상세 상단의 배지는 16px이며, `pdp.recipe.tsx`의 상세 예외로 상품명은 36px/900/36px, 판매가는 22px/130%로 표시한다. 판매가 숫자 500과 원 단위 700은 기존 상세 규격을 사용한다. 배지와 상품명 사이, 상품명과 가격 사이의 간격은 각각 12px이다. 제목과 가격의 크기는 사용자가 첨부한 484px 프레임을 기준으로 추정했으며, HKIT-3907 요청에서 배지 16px·상품명 36px·가격 22px을 확인했다. 로컬 Chromium 1280px에서 세 크기와 모바일 390px에서 배지 12px을 확인했다. 출처는 사용자 요청과 `ProductCard.tsx` 작업 트리다. [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP) · [상세 표시 데이터](routing.md#pc-상품-상세-상단-식별-정보-2026-12-24)

Chromium에서 `/products/shoe-1`의 PC 1920px 전후를 비교해 성별·활동 행 제거와 상품명 36px·판매가 22px을 확인했다.

## 상품 카드 본문 공통 정책 (2026-12-17)

일반 상품목록·검색 결과·기획전·Best/New·추천 상품·관심상품·최근 본 상품은 `ProductCard`의 공통 본문 레시피를 사용한다. 홈 베스트셀러, 상품 상세·러닝세션·장바구니·주문 완료의 추천, 퍼블리싱 가이드의 카드 예시에도 적용한다. 타이포그래피는 디자인 시스템의 **PC-Product Details**와 **Mo-Product Details**, 단락 간격은 HOKA Design의 PC·모바일 **Product Details 간격 가이드**를 기준으로 한다. [HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0) · [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)

| 본문 요소 | PC 크기·굵기 | 모바일 크기·굵기 | 줄높이 |
| --- | --- | --- | --- |
| 프로모션 배지 | 14px · Medium 500 | 13px · Medium 500 | 150% |
| 성별·상품명·할인율·판매가 숫자 | 16px · Medium 500 | 13px · Medium 500 | 150% |
| 판매가 원 단위 | 16px · Bold 700 | 13px · Bold 700 | 150% |
| 취소선 정상가 전체 | 16px · Regular 400 | 13px · Regular 400 | 150% |
| 추천 활동·컬러 수와 발볼 안내 | 14px · Regular 400 | 12px · Regular 400 | 150% |
| 카드의 장바구니 담기 라벨 | 14px · Medium 500 | 12px · Medium 500 | 공통 Button·Typography |

### 주문 상품 요약의 글자 크기와 굵기

`ProductCard`와 `OrderProductSummary`는 `ProductCard.recipe.tsx`의 `productBodyStyles`를 공유한다. 성별·상품명·할인율·판매가 숫자는 PC 16px·모바일 13px Medium(500), 취소선 정상가는 같은 크기 Regular(400), 판매가 원 단위는 Bold(700)다. 주문 옵션은 카드의 옵션 안내와 같은 PC 14px·모바일 12px Regular(400)를 사용한다. 공통 본문 글자의 행간은 150%다. 주문서·쿠폰·취소 및 반품 신청·재입고 알림·리뷰·문의 주문상품 조회의 대체 `content`는 해당 항목에 공통 역할 속성을 사용한다.

대체 콘텐츠에서는 `data-product-name`, `data-product-gender`, `data-product-option`으로 항목 역할을 지정한다. 공통 `ProductPrice`는 금액 역할 속성을 제공한다. 단락 그룹은 `data-product-identity`, `data-product-identity-details`, `data-product-identity-labels`를 사용한다. 썸네일 규격, 수량 조절·리뷰·처리상태 영역의 배치, 주문 표의 별도 금액 열은 각 화면에서 관리한다. 출처는 사용자 요청과 `ProductCard.recipe.tsx`, `OrderProductSummary.tsx` 및 주문 상품 요약 호출부 작업 트리다.

Chromium PC 1440px·모바일 375px에서 34개 경로의 대표 주문 상품 행을 변경 전후로 비교했다. 표시된 본문 항목의 글자 크기와 굵기를 확인했으며 각 쌍의 썸네일 크기와 썸네일에서 본문까지의 16px 간격도 일치했다. 상품목록·검색·기획전·홈 베스트셀러·관심상품의 상품 카드 10개에서도 기존 실측값과 일치했다. 로컬 Webpack 촬영 시 고객센터 색상 선언은 생성 CSS에서 임시 보정했다.

### 상품 카드와 주문 상품 요약 단락 간격

Chromium PC 1440px·모바일 375px에서 34개 주문 상품 요약 경로의 전후 대표 행을 비교했다. 대표 8개 경로는 글자 크기·굵기를 통일한 Git 스테이지를 기준으로 변경 전 간격을 다시 측정했다. 취소 신청의 상품명과 옵션 사이는 두 플랫폼에서 6px에서 4px로, 보유 쿠폰 조회의 옵션과 가격 사이는 PC 4px에서 8px, 모바일 4px에서 6px로 바뀌었다. 기존 상품 카드 10개에서는 본문 실측값이 일치했다.

디자인에서 상품명·할인율·판매가 숫자는 영문 Body Medium, 정상가는 한글 Body Regular, 판매가 원 단위는 Pretendard Bold로 지정되어 있다. 카드의 상품명은 기존 Typography 언어 판정을 사용한다. 카드가 제공하는 요소에만 공통 스타일을 적용하며, 구매일·옵션 변경·수량 조절·신청일·리뷰·환불 상태의 전체 시안 간격은 아래 [상품 타일 간격 기록](#상품-타일-본문-세로-간격-2026-12-15)을 참고한다.

| 인접한 본문 요소 | PC | 모바일 |
| --- | ---: | ---: |
| 배지 → 식별 영역 | 6px | 6px |
| 성별 → 상품명 | 0px | 2px |
| 상품명 → 주문 옵션 | 4px | 4px |
| 상품명 → 첫 가격 줄 | 8px | 6px |
| 주문 옵션 → 첫 가격 줄 | 8px | 6px |
| 취소선 정상가 → 할인 판매가 줄 | 4px | 4px |
| 할인율 ↔ 판매가 가로 간격 | 8px | 8px |
| 판매가 → 추천 활동 | 12px | 8px |
| 추천 활동 → 옵션 안내 또는 색상 썸네일 | 6px | 6px |
| 판매가 → 옵션 안내 또는 색상 썸네일, 추천 활동이 없을 때 | 본문 직계 컬러칩 그리드 12px, 그 외 6px | 6px |

가격 시작 간격은 식별 그룹 간격 4px과 가격 상단 여백 PC 4px·모바일 2px을 합한 값이다. 가격 다음 추천 활동에는 본문 그룹 간격 6px과 옵션 묶음 상단 여백 PC 6px·모바일 2px을 적용한다. [PC 상품 카드의 옵션과 별점 간격](#pc-상품-카드의-옵션과-별점-간격-2027-01-01)을 참고한다. 배지 사이 가로 간격은 PC 정의의 6px을 공통으로 사용한다. 모바일 참조에는 배지 하나가 표시된다. 할인율과 금액 사이 8px은 두 참조에서 확인했다.

본문 글자와 단락 간격은 `productBodyStyles`가 소유한다. 카드 너비·썸네일 비율·본문 좌우 여백·옵션의 표시 조건·호버와 선택·품절 딤은 각 화면의 기존 계약을 따른다. `thumbnailSpacing`은 본문 바깥에서 썸네일과 본문 사이 간격을 선택한다. 상품 상세·장바구니·주문서가 독립적으로 호출하는 `ProductIdentity`와 `ProductPrice`는 각자의 가격 표시 규격을 사용한다. 출처는 위 두 Figma 파일과 `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다.

Chromium PC 1440px와 모바일 375px에서 20개 URL의 카드 영역 22곳을 변경 전후로 촬영했다. 상품명·성별, 가격·할인율·원 단위, 표시되는 배지·활동 및 옵션 안내의 계산 글자 스타일을 공통 값과 대조했다. 표시되는 항목 조합에서 성별과 상품명, 상품명과 가격, 가격과 추천 활동, 정상가와 판매가, 할인율과 판매가의 간격을 확인했다. 변경 전은 검색과 일반 목록을 먼저 통일한 작업 트리다. 촬영은 로컬 Webpack의 생성 CSS에서 고객센터 색상 선언을 임시 보정해 진행했다.

## 검색·카테고리 상품 카드 스타일 통일 (2026-12-17)

이 절은 전체 화면 공통 정책을 반영하기 전의 검색·카테고리 작업 이력이다.

검색 결과와 일반 카테고리 목록은 `ProductListingPage.tsx`에서 공통 `ProductCard`의 `bodyPresentation="plp"`를 사용한다. 카드 본문의 반응형 간격과 글자 스타일은 `ProductCard.recipe.tsx`가 관리한다. 목록 그리드와 옵션 요약 표시 조건은 각 화면의 기존 규격을 따른다. 출처는 사용자 요청과 `ProductListingPage.tsx`, `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다.

Codex가 Chromium PC 1440px와 모바일 375px에서 일반 상품 Pulse Knit 6과 할인 상품 Daily Motion 3을 비교했다. 두 화면의 상품명에서 첫 가격까지 간격은 PC 8px, 모바일 4px였다. 성별·상품명은 PC 16px, 모바일 13px였고 판매가 숫자 500과 취소선 정상가 400도 일치했다. PC 판매가에서 옵션 요약까지 간격은 두 화면 모두 39px였다. 로컬 Webpack 검증 시 SCSS 파싱을 막는 별도 고객센터 색상 선언은 생성 CSS에서 임시 보정했다.

`5f0953b0`과 변경 작업 트리에서 20개 URL의 카드 영역 22곳을 PC·모바일로 캡처했다. 검색 결과의 PC 간격과 모바일 글자 크기가 바뀌었고, 나머지 42쌍의 대표 카드에서 측정한 글자, 간격, 이미지 크기와 품절 표시가 일치했다. 범위에는 일반·트레일·품절 목록, 남녀 Best/New, 기획전, 홈과 상품 상세·러닝 세션·장바구니·주문 완료의 추천, 관심·최근 본 상품, 퍼블리싱 가이드 두 탭이 포함된다.

## 검색·카테고리·Best/New 상품 카드 굵기 (2026-12-16)

검색·일반 상품 목록·Featured Best/New의 PC·모바일 상품 카드는 성별, 상품명, 일반 판매가 숫자, 할인 적용 판매가 숫자를 Medium(500)으로 표시한다. 취소선이 있는 정상가는 Regular(400)이다. 할인율과 원 단위의 굵기는 각 화면의 기존 규격을 따른다. 출처는 사용자 지정과 `ProductListingPage.tsx`, `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다.

Chromium PC 1440px와 모바일 375px의 검색·일반 목록·남성 Best·New에서 일반 상품 Pulse Knit 6과 할인 상품 Daily Motion 3의 계산 굵기를 확인했다. 상품명 링크도 500이며 취소선 정상가는 400이었다.

## 상품 타일 본문 세로 간격 (2026-12-15)

[디자인 진행중](https://www.figma.com/design/4VkPuezGVQoWQt3gn0ZbYx)의 **공통 사용 가이드 → Product Tiles** 프레임과 사용자 첨부 캡처를 기준으로 한다. 표는 카드 본문에서 위·아래 두 항목이 시안에 나온 순서대로 인접할 때의 세로 간격이다. 단위는 px이다.

| 위 항목 → 아래 항목 | PC | 모바일 |
| --- | ---: | ---: |
| 배지 → 구매일 | 6 | 6 |
| 구매일 → 성별 | 6 | 6 |
| 성별 → 상품명 | 0 | 2 |
| 상품명 → 옵션 요약 | 4 | 4 |
| 옵션 요약 → 옵션 변경 | 8 | 6 |
| 옵션 변경 → 수량 조절 | 10 | — |
| 수량 조절 → 정가 | 8 | — |
| 옵션 변경 → 정가 | — | 8 |
| 정가 → 할인율·할인가 행 | 4 | 4 |
| 할인율·할인가 행 → 신청일 | 4 | 4 |
| 신청일 → 추천 활동 | 12 | 8 |
| 추천 활동 → 컬러 수 | 6 | 6 |
| 컬러 썸네일 → 별점·리뷰 수 | 21 | 13 |
| 별점·리뷰 수 → 리뷰 문구 | 9 | 9 |
| 리뷰 문구 → 장바구니 담기 | 18 | 12 |
| 장바구니 담기 → 환불완료 | 6 | 18 |

`—`는 해당 플랫폼 예시에 항목 조합이 표시되지 않았다는 뜻이다. 컬러 수와 컬러 썸네일 사이 간격은 이 가이드에 별도 표기가 없다. 구체적인 카드 본문 조합과 할인율의 가로 간격은 [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)을 따른다.

공통 `ProductCard`의 목록·캐러셀 본문에서 성별–상품명 간격은 PC 0px·모바일 2px이다. 검색과 Featured의 PC 배지–식별 영역 및 추천 활동–옵션 수는 6px 간격을 적용한다. PC 1440px·모바일 375px에서 홈 Best sellers, 신발 PLP, 검색, 남성 Featured Best·New를 캡처했다. 홈과 신발 PLP는 기존 화면 규격이 적용되어 캡처 전후 기준 간격이 같았다. 의류·용품 빈 목록은 캡처로 확인했다.

관심상품과 최근 본 상품은 같은 상품 카드 간격을 사용한다. PC 1440px에서 성별–상품명은 2px에서 0px로 바뀌었고, 모바일 375px에서는 2px이다. 추천 활동–옵션 수는 두 화면의 PC·모바일에서 8px에서 6px로 바뀌었다.

## PC PLP 상품 카드 본문 간격 (2026-12-11)

PC 일반 상품 목록의 `plp` 카드 본문은 배지–성별 6px, 성별–상품명 0px, 상품명–가격 8px, 가격–추천 활동 12px, 추천 활동–옵션 수 6px을 적용한다. 상품명–가격은 그룹 간격 4px과 가격 상단 패딩 4px, 가격–추천 활동은 그룹 간격 6px과 활동 상단 패딩 6px으로 구성한다. 배지 가로 간격은 6px이다. 출처는 이슈, Product Tiles의 PC-Product Details 정의와 `ProductCard.recipe.tsx` 작업 트리다. [HKIT-3777](https://hokakorea.atlassian.net/jira/browse/HKIT-3777) · [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)

Chromium 1440px·1025px의 남성 목록에서 위 간격과 카드 사이 열 간격 16px을 확인했다. 1024px·390px에서 모바일 본문 간격과 카드 열 간격 8px을 확인했으며, PC 검색 목록은 기존 상품 식별 영역의 12px 간격을 사용했다.

## 상품 상세 옵션 컬러명 Medium (2026-12-11)

`ProductColorSelector`의 상세 모드에서 선택한 첫 컬러명을 HOKA 14px Medium(500)으로 표시한다. 장바구니용 컬러명은 별도 표시 분기를 사용한다. [상품 상세 적용 경로와 검증](routing.md#pdp-옵션-컬러명-굵기-2026-12-11)

## 러닝세션 상세 안내 문구 공통 줄높이 (2026-12-11)

러닝세션 상세의 안내 사항과 주의 사항은 같은 목록 스타일로 PC·모바일 줄높이 1.75를 적용한다. [구현과 실측](running-session-design.md#세션-안내-하단-주의-사항-2026-12-11)

## 러닝세션 PC 세션 안내 정보 행 패딩 (2026-12-11)

`runClubSessionFactSlots`의 `guide` 행은 PC 위아래 패딩 18px, 모바일 24px을 사용한다. [시안과 실측](running-session-design.md#pc-세션-안내-정보-행-패딩-2026-12-11)

## 러닝세션 PC 포스터 보조 제목 (2026-12-11)

세션 안내 포스터의 `ContentHeader` 보조 제목에 PC 영문 H1을 전달하고 제목과의 간격을 20px로 적용한다. [구현과 실측](running-session-design.md#pc-세션-안내-포스터-보조-제목-2026-12-11)

## 러닝세션 상세 안내 사항의 줄높이 (2026-12-11)

러닝세션 상세의 안내 사항 항목에 PC·모바일 공통 줄높이 1.75를 적용한다. [구현과 실측](running-session-design.md#상세-안내-사항-본문-행간-2026-12-11)

## 러닝세션 PC 상세 정보 간격 (2026-12-11)

`runClubSessionFactSlots`의 상단 정보 목록에 PC 행·열 간격 16px을 적용한다. [간격 실측](running-session-design.md#pc-상세-상단-정보-간격-2026-12-11)

## 러닝세션 PC 목록 배지 높이 (2026-12-11)

러닝세션 목록과 상세의 PC Road·Trail 배지는 공통 `Badge`에 `runClubCategoryBadge`를 전달해 배경 높이를 27px로 맞춘다. [목록 실측](running-session-design.md#pc-목록-카테고리-배지-높이-2026-12-11) · [상세 실측](running-session-design.md#pc-상세-카테고리-배지-높이-2026-12-11)

## PDP 혼합 상품명 글자 크기 (2026-12-11)

`ProductIdentity`의 상세 제목은 한글에 Pretendard, 영문에 The Future HOKA를 사용한다. 두 구간에 PC H6B 32px과 모바일 H5B 28px을 각각 적용한다. 두 글꼴의 굵기는 900이고 한글 구간은 제목의 줄높이 30.72px을 상속한다. 출처는 사용자 첨부 화면과 `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다. [HKIT-3805](https://hokakorea.atlassian.net/jira/browse/HKIT-3805)

Chromium 1440px·390px에서 신발과 의류 PDP의 글자 크기, 굵기, 줄높이를 실측했다. 퍼블리싱 가이드의 두 고정 플랫폼 예시에서도 한글·영문 규격을 확인했다.

## PDP 상품명 위아래 간격 (2026-12-11)

`ProductIdentity` 상세 제목의 배지–상품명과 상품명–가격 공통 간격은 16px이다. 의류 PDP의 모바일 전용 간격은 각각 8px과 10px이다. 출처는 사용자 첨부 화면과 `ProductCard.tsx` 작업 트리다. [HKIT-3804](https://hokakorea.atlassian.net/jira/browse/HKIT-3804)

Chromium 1440px·390px에서 신발과 의류 PDP의 간격을 실측했다. 퍼블리싱 가이드의 두 고정 플랫폼 예시에서도 16px 간격을 확인했다.

## 추천 상품 카드 할인율 굵기 (2026-12-11)

`ProductCard.recipe.tsx`의 `recommendation` 본문에서 할인율에 PC·모바일 모두 Medium(500)을 적용한다. 이 레시피는 상품 상세와 다른 추천 레일에서 공유한다. Chromium 1440px·390px의 `/products/shoe-1`에서 추천 카드의 `20%` 굵기가 500으로 계산됨을 확인했다. 출처는 사용자 브라우저 코멘트와 해당 레시피 작업 트리다. [HKIT-3789](https://hokakorea.atlassian.net/jira/browse/HKIT-3789)

## 영문·숫자·한글의 유니코드 글꼴 지정 (2026-12-08)

2026-12-28 멤버십 소개 PC의 안내문과 오픈 소개 본문은 `--font-pretendard`를 우선한다. 루트의 기존 Pretendard 등록에 `U+0020-007E`를 포함하고 공통 스택 순서는 유지했다. Codex가 Chromium에서 안내문 본문의 Pretendard Regular와 보기·닫기의 SemiBold를 확인했다. Let’s Fly Korea는 본문 폭 1905px에서 문자 범위 변경 전후의 전체 본문 캡처가 일치했다. [멤버십 픽셀 검수](event-publishing.md#멤버십-소개-검증-기록-2026-12-28)

HKIT-3759의 혼합 상품명과 가격을 위해 `--font-family-korean`도 공통 폰트 스택을 사용한다. RootLayout의 문자 범위에 따라 ‘W 마하 PRO’의 영문과 ‘219,000원’의 숫자·쉼표는 The Future HOKA로, ‘마하’와 ‘원’은 Pretendard로 표시한다. 두 폰트가 다루지 않는 문자는 Arial 및 시스템 폴백을 사용한다. Panda `ko` 토큰과 CSS 변수 직접 사용처에 같은 스택이 적용된다. `Typography.language`의 기존 크기·행간·자간·굵기 선택 규칙은 유지한다. 작업 트리 출처는 `src/styles/global.scss`와 `src/components/common/atoms/Typography.tsx`다. [루트 폰트 등록](routing.md#루트-레이아웃의-폰트별-문자-범위-2026-12-08).

2026-12-08 Codex는 Chrome에서 상품 목록의 실제 상품명·가격과 같은 페이지에 삽입한 혼합 검증 문구 ‘W 마하 PRO’, ‘219,000원’을 PC 1440px·모바일 390px로 확인했다. CDP로 문자별 실제 렌더링 폰트를 확인하고, 두 폰트의 모든 face에 문자 범위가 생성되는지 대조했다.

## 상품 상세 옵션 결과 PC·모바일 시안 (2026-12-04)

PC·모바일 결과의 옵션명은 14px/400, 행 금액 숫자와 원 단위는 16px/500·700, 합계 금액은 18px/500·700이다. 옵션 행 상단은 1px `#E9EAEB`, 합계 상단은 2px 검정이다. 모바일 구매 버튼 글자는 15px/700이고 장바구니 외곽선은 1px 검정이다. 모바일 수량 입력은 12.44px/400이며 기존 공통 아이콘 크기를 사용한다.

모바일 375×815px 1배율 대조에서 기본·최대 높이 시트 상단 y=437·92px, 첫 옵션선 y=473·128px, 행 높이 102px, 합계선 y=677px, 버튼 상단 y=739px·높이 44px와 간격 8px를 확인했다. PC 1920px에서는 목록 폭 484px, 행 높이 118px, 옵션선 1px 회색과 합계선 2px 검정을 확인했다. PC에서 옵션이 없을 때 사이즈 선택기와 구매 버튼 사이에는 빈 선택 목록을 두지 않아 간격이 40px이다.

상품 상세의 선택 컬러, 선택 결과 및 상품 정보는 첫 번째 컬러명을 표시한다. 선택용 식별자와 원본 옵션 값은 유지한다. 상품 설명을 렌더링할 내용이 없으면 빈 설명 컨테이너를 렌더링하지 않는다. `shoe-6` 모바일의 상품 정보에서 빈 노드가 없고 제목과 첫 항목 사이가 24px임을 확인했다. 출처는 [HOKA 상품 상세 옵션 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 [상품 상세 작업 트리](../../src/app/products/%5Bid%5D/_components/ProductDetailContent.tsx)다.

[HOKA 디자인 시스템의 Size Selector (PDP)](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0) Selected는 검정 배경·흰 글자, 높이 40px, 영문 Body B6 14px/400이다. 상품 상세가 [공통 사이즈 선택기](../../src/components/common/molecules/SizeSelector/SizeSelector.tsx)에 선택값을 전달하면 기존 스타일과 `aria-checked`가 함께 적용된다. [상품 옵션 사이즈 선택기](../../src/components/common/molecules/ProductOptionSelectors/ProductSizeSelector.tsx)는 선택된 버튼을 다시 누르는 동작을 선택적 콜백으로 전달한다. Codex가 2026-12-04 KST에 `shoe-6` 모바일 522px와 PC 1025px에서 색상, 높이, 글자 크기·굵기 및 선택 접근성 상태를 실측했다.

## 주문 상품 조회 모달 제목 굵기 (2026-12-04)

사용자 화면 코멘트에 따라 [ModalDialog 레시피](../../src/components/common/layouts/ModalDialog.recipe.tsx)의 `orderLookup` 제목은 PC 24px·모바일 20px에서 굵기 700을 사용한다. 고객센터 `/support/inquiries/new/order-products` PC 1199px·모바일 375px와 마이페이지 `/mypage/inquiries/new/order-products` PC 1440px에서 계산값과 모달의 접근성 제목 연결을 확인했다.

## 장바구니·주문 결제 상품 목록 글자 규격 (2026-12-08)

모바일 상품명·성별·옵션 변경은 Medium 13px, 상품 옵션은 Regular 12px이다. PC의 주문 결제·보유 쿠폰 조회 상품 가격은 16px, PC 장바구니 상품 가격은 14px, 모바일 상품 가격은 13px이다. 정상가는 Regular, 할인율·판매가 숫자는 Medium, 판매가의 원 단위는 Bold다. 상품명·옵션·가격의 행간은 150%이며 옵션 변경 버튼은 공통 버튼 기본 행간을 사용한다. 모바일 장바구니 하단 총 결제금액 라벨과 숫자는 Medium, 원 단위는 Bold다. [HOKA 장바구니·주문 화면 검수 보드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

`ProductCard.recipe.tsx`의 `orderProductTypographyRecipe`에서 세 화면의 상품명·옵션·가격 스타일을 관리한다. `ProductPrice`는 장바구니·주문 결제 가격 표시를 공유한다. 작업 트리 출처는 해당 레시피와 `ProductCard.tsx`, `CartProductSection.tsx`, `CartOrderActions.tsx`, `CheckoutSummary.tsx`, `CheckoutCouponDialog.tsx`다.

2026-12-08 Codex는 브라우저에서 장바구니·주문 결제·보유 쿠폰 조회의 PC 1440px 및 모바일 390px 글자 크기·굵기·행간을 확인했다.

## PC 보유 쿠폰 조회 금액 요약 (2026-12-08)

`CheckoutCouponDialog`의 주문금액·할인금액에는 `styles.primarySummaryRow`, 상품할인·장바구니에는 `styles.discountSummaryRow`를 적용한다. 공통 `AmountRow`가 제공하는 라벨·금액·숫자 속성을 사용해 PC 라벨을 Regular로, 세부 할인 라벨과 금액을 `#4D4D4D`로 표시한다. PC 금액은 Medium이다. 총 결제금액은 모달 레시피의 쿠폰 스타일에서 라벨 Medium, 금액 숫자 Bold, 통화 단위 Medium을 적용한다. [화면과 시안](routing.md#pc-보유-쿠폰-조회-금액-요약-2026-12-08).

작업 트리 출처는 `src/app/checkout/_components/CheckoutCouponDialog.tsx`, `src/components/common/layouts/ModalDialog.recipe.tsx`, `src/components/common/molecules/AmountRow.tsx`다.

2026-12-08 Codex는 로컬 미리보기의 PC 1440px에서 해당 크기·굵기·색상을 확인했다. 모바일 390px은 시안과 주문금액·할인금액 14px, 상품할인·장바구니 라벨 12px, 총 결제금액 라벨 14px 및 숫자·통화 단위 16px가 일치했다. 모바일 세부 할인 통화 단위는 구현 14px·시안 12px이고, 총 결제금액 통화 단위는 구현 Regular·시안 Medium이다.

## 모바일 주문 상품 조회 구분선 (2026-12-08)

`modalOrderLookupContentRecipe`의 `order` 슬롯은 PC와 모바일의 주문 사이 구분선에 같은 `black.20` 색상을 사용한다. `orders` 슬롯의 목록 시작선은 기존 `thinStrong`을 사용한다. [시안과 검증](support-design.md#모바일-주문-상품-조회-구분선-2026-12-08).

## 고객센터 문의 유의사항 (2026-12-30)

박규진 기획자 요청으로 [InquiryCautions](../../src/components/support/InquiryCautions.tsx)의 1:1 문의 목록과 작성 화면에서 환불계좌 등록 경로 안내를 삭제했다. 상품별 문의 경로, 등록 후 수정·삭제 제한, 개인정보·계좌정보 기재 시 질문이 삭제될 수 있다는 안내는 유지했다. 상품 상세의 상품 문의는 별도 목록을 사용한다.

로컬 Chrome에서 `/support/inquiries`(1249·390px)와 `/support/inquiries/new`(1440·390px)를 열어 두 화면 모두 유의사항 세 항목만 표시되는 것을 확인했다.

## 문의 첨부파일 삭제 버튼 (2026-12-08)

문의 작성의 파일명 옆 삭제 버튼은 공통 `Button`의 `icon` 옵션을 사용한다. `Icon`의 `hoka-attachment-closed`는 배경과 테두리를 포함한 디자인 원본 SVG를 표시한다. [디자인과 검증](support-design.md#문의-첨부파일-삭제-버튼-2026-12-08).

## 고객센터 PC 글자 크기 (2026-12-08)

`SidebarNavigationLayout`의 고객센터 모드는 사이드바 제목에 PC 22px Bold를 사용한다. 메인 바로가기 제목은 `SupportQuickLinks`에서 PC 20px Bold로 지정한다. [모바일 표시와 검증](support-design.md#고객센터-pc-글자-크기-2026-12-08).

## 공통 모달 제목 굵기 (2026-12-07)

고객센터 Figma의 모달 공통 수정 주석에 따라 `ModalDialog.recipe.tsx`의 제목 기본 굵기를 PC·모바일 Bold(700)로 지정했다. 주문 상품 조회와 사이즈 가이드도 공통 굵기를 사용한다. Chromium 1920px·375px에서 주문 상품 조회, 사이즈 가이드, 필수 입력 안내, 로그아웃 확인, 배송조회, 보유 쿠폰 조회 제목의 굵기 700과 크기 24px·20px를 확인했다. [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)

## 주문 목록의 장바구니 담기 간격 (2026-12-07)

2026-12-17 사용자 요청에 따라 주문 목록과 상세의 PC 상품 정보–버튼 간격을 18px로 통일했다. 두 화면은 `OrderProductSummary.cartAction="compact"`를 사용하며 모바일 간격은 12px이다. 출처는 `OrdersProducts.tsx`, `OrderDetails.tsx`, `OrderProductSummary.tsx` 작업 트리다.

`OrdersProducts.tsx`의 PC 주문 목록 상품 행에 `OrderProductSummary.cartAction="compact"`를 적용해 상품 정보와 장바구니 담기 사이 간격을 32px에서 8px로 줄였다. 간격 수치는 Figma의 축소 요청에 맞춰 선택한 구현값이다. Chromium에서 PC 1920px 주문 목록 8px과 주문 상세 32px, 모바일 375px 주문 목록 12px을 확인했다. 출처는 장바구니/주문하기 피드백과 `OrdersProducts.tsx`, `OrderProductSummary.tsx` 작업 트리다. [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)

## 최근 본 상품 빈 화면의 안내 문구 (2026-12-07)

`MyPageProductHistory.tsx`의 빈 화면 제목·설명에서 강제 줄바꿈을 제거했다. 최대 320px의 기존 내용 영역에서 문구가 공간에 맞춰 표시된다. Chromium PC 1920px(내용 영역 320px)·모바일 375px(304px)에서 제목과 설명이 각각 한 줄로 표시됨을 확인했다. 출처는 사용자 확인 요청과 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 최근 본 상품 빈 화면 주석이다.

## 마이페이지·검색 UI 피드백 (2026-12-07)

- PC 검색 패널 닫기 행은 76px이고, 닫기 아이콘은 18px이다. 모바일은 기존 56px 행과 20px 아이콘을 사용한다. [위치 규격](state.md#pc-검색-패널-닫기-버튼-위치-2026-12-16).
- 검색 패널 닫기 행의 하단선을 양쪽 플랫폼에서 제거하고 모바일 검색 입력 포커스 선을 2px로 표시한다. [입력과 닫기 검증](state.md#공통-검색-패널의-입력-강조-2026-12-07).

- 재입고 알림 상품 행 상하 패딩은 PC 24px, 모바일 16px이다. 최근 본 상품의 빈 안내는 최대 320px 영역을 사용한다. 출처는 `MyPageProductHistory.tsx`와 `EmptyState.recipe.tsx`다.
- 모바일 빈 검색 결과의 숫자는 16px이며 PC·모바일 빈 안내 설명은 검정이다. 공통 검색 자동완성의 일치 글자는 700이다. 출처는 `ProductListingPage.tsx`, `EmptyState.recipe.tsx`, `ShopShell.tsx`다.
- 모바일 주문 목록은 날짜 아래에 검정 선을, 주문 끝에 연한 선을 사용한다. 주문 상세의 받는사람 정보와 결제수단 행은 PC 16px이며 결제수단 값은 라벨 옆에 왼쪽 정렬한다. 취소·반품 상세는 검정 1px 시작선과 모바일 섹션 사이 40px을 적용한다. 배송조회 상품추적 표 시작선은 검정 1px이다. 출처는 `OrdersProducts.tsx`, `OrderDetails.tsx`, `OrderTrackingDialog.tsx`다.
- 주문 조회 PC 빈 화면의 안내 영역 하단선을 제거했다. 출처는 `EmptyState.recipe.tsx`다.

### 취소·반품내역 PC 빈 화면 (2026-12-07)

첨부 시안과 브라우저 코멘트에 따라 `/mypage/returns/preview-empty`의 빈 영역 시작점과 안내 문구 사이를 240px로 지정하고 위아래 구분선을 제거했다. `OrdersList.tsx`의 빈 분기가 공통 `EmptyState`를 표시하고 PC 간격은 `EmptyState.recipe.tsx`의 `plain`과 `claimHistory` 조합에서 관리한다. Chromium PC 1920px에서 안내문까지 240px과 상하 구분선 0px, 모바일 375px에서 기존 빈 영역 120px, PC 항목이 있는 상태에서 3개 주문 행을 확인했다.

## 취소·반품내역 PC·모바일 시안 (2026-12-04)

PC 주문일자는 20px/700이며 주문번호 그룹과의 간격은 12px, 그룹 내부는 4px이다. 주문정보 아래 검정 1px 선의 위·아래 여백은 각각 24px이고, 상품 행 아래 선은 1px `#E9EAEB`다. 844px 본문에서 상품·수량·금액·처리상태 열은 404/120/200/120px이다. 수량과 금액은 좌우 24px 안쪽 여백에 우측 정렬하며 일반 본문은 16px/500을 사용한다.

모바일 주문일자 그룹·점·주문번호 그룹 사이 간격은 2px, 각 텍스트 그룹 내부는 4px이다. 주문정보 아래와 같은 주문의 상품 사이에는 1px `#E9EAEB`, 주문 그룹 끝에는 1px 검정선을 표시한다. PC는 주문정보 아래 검정선과 상품 사이·주문 그룹 끝 회색선을 사용한다. 주문일자는 모바일 14px/500, 주문번호는 14px/400이다. `OrderProductSummary.compactAmount`의 기본값은 `false`이며, 취소·반품내역 모바일에서만 지정한다. 해당 가격의 숫자는 The Future HOKA Medium 13px/500, `원`은 Pretendard Bold 13px/700이다.

출처는 [HOKA 취소·반품내역 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 [OrderProductSummary 작업 트리](../../src/components/common/molecules/OrderProductSummary.tsx)다. PC 1920px·모바일 375px에서 간격·테두리·열·타이포 계산값과 빈 목록을 확인했다. 주문/배송조회에서 PC 날짜 22px·모바일 가격 14px/500 기본값도 확인했다.

PC 기준 공통 목업의 주문 그룹은 3개이고 상품 수는 1·2·2개다. 날짜·주문번호·상태는 두 플랫폼에서 같으며 상품 행 순서는 취소완료 3개와 환불완료 2개다. 1배율 스크린샷에서 PC 구분선의 x=682px·폭 844px와 모바일 x=16px·폭 343px가 시안과 일치했다. PC 첫 구분선은 시안 y=421px·로컬 y=470px이며 첫 선 기준 나머지 선의 위치 차이는 최대 2px였다. 모바일 첫 선은 y=395px·398px이고 상품 행 높이 128px와 그룹 간격 24px가 일치했다. 모바일 시안의 2·1·1·1개 구성과 달라 마지막 선은 시안 y=1221px·로컬 y=1162px였다.

## 상품 상세의 첫 번째 컬러명 표시 (2026-12-04)

PC·모바일 상품 상세 제목은 접두어 없이 첫 번째 컬러명만 표시한다. 예를 들어 `Lilac Cream / Tangerine Glow`는 `Lilac Cream`으로 보인다. 썸네일의 접근성 이름과 선택 이벤트에는 전체 값을 사용한다. 장바구니용 분기는 기존 `컬러:` 접두어와 전체 값을 표시한다.

출처는 사용자 첨부 및 후속 요청과 [ProductColorSelector 작업 트리](../../src/components/common/molecules/ProductOptionSelectors/ProductColorSelector.tsx)다. `/products/shoe-19`의 PC 1440px·모바일 390px에서 초기 제목 `Lilac Cream`, 두 번째 썸네일 선택 후 제목 `Black`, 선택된 썸네일의 전체 이름을 확인했다. `/products/pdp-preview/apparel` 모바일에서도 제목 `Black`을 확인했다.

## 상품 상세 컬러 선택 썸네일 프레임 (2026-12-21)

상품 상세의 컬러 선택 썸네일은 PC 74×74px·모바일 76×76px 정사각형 프레임과 흰색(`#fff`) 배경을 사용한다. 이미지 너비를 100%로 맞추고 높이는 원본 비율을 따른다. 4:5 이미지처럼 정사각형보다 세로로 긴 컷은 가운데 정렬하고 프레임 밖의 상·하단을 자른다. 선택 밑줄은 프레임 하단에 표시한다. 출처는 사용자 브라우저 코멘트와 [ProductColorSelector 작업 트리](../../src/components/common/molecules/ProductOptionSelectors/ProductColorSelector.tsx)다.

Chrome PC 1440px·모바일 375px에서 의류와 신발 상세 썸네일의 프레임, 배경, 이미지 비율, 선택 동작을 확인했다.

### 상품 상세 기본 이미지의 컬러 썸네일 배경 (2026-12-18)

일반 상세 썸네일은 흰색 프레임을 사용한다. 이미지 주소에 `img_comming_soon`이 들어간 항목은 `:has()`로 찾아 기본 이미지와 같은 `#ECECEC`를 적용한다. 이 문자열은 Next 이미지 최적화 URL에서도 식별할 수 있다. 정사각형 프레임·가운데 크롭·선택 밑줄은 위 상세 규격을 따르며 장바구니에는 적용하지 않는다.

## 상품리뷰 목록의 작성·수정 버튼 (2026-12-01)

상품리뷰 목록의 작성·수정 버튼은 기존 레이블, 공통 Button 외형과 행 배치를 사용한다. 팝업 열기와 입력 상태를 제거했으며 운영 버튼 연결 책임은 리뷰 통합 소유자에게 있다. 작성 가능·작성한 리뷰의 탭·정렬·건수·빈 상태를 유지한다. 두 목록은 PC와 모바일에서 96px 상품 썸네일 위 관심상품 토글을 표시하지 않는다. 출처는 사용자 브라우저 코멘트와 `ReviewsContent.tsx`, `reviewFixtures.ts` 작업 트리다.

## 상품 목록 홍보 카드 미노출 (2026-12-01)

1차 개발 범위의 상품 목록과 검색 결과에서는 데일리 러닝화 가이드 카드를 표시하지 않는다. `ProductListingPage.tsx`에서 목록 중간과 모바일 목록 하단의 카드 삽입을 주석 처리했다. 공통 결과 그리드는 상품만 원래 순서로 표시한다.

PC 1440px·모바일 390px에서 남성 Coming Soon, 여성 상품 목록, 검색 결과, 남성 Best를 열어 카드 제목과 이미지가 표시되지 않는 것을 확인했다. 남성 Coming Soon에는 두 화면 모두 상품 8개가 표시됐다.

## 주문서 원가·동의 오류와 상품 옵션 (2026-12-01)

할인 전 원가는 PC·모바일 모두 취소선과 tertiary 색상 `#777`을 사용한다. 필수 동의 오류 문구는 error 색상 `#C00`을 사용한다. 상품 옵션은 양쪽 모두 Regular(400)로 표시한다. PC 주문서는 `OrderProductSummary.optionWeight`에 Regular를 전달하며 옵션을 생략한 주문내역 호출부는 Medium을 사용한다.

출처는 사용자 첨부 주문/결제 수정 이미지와 `CheckoutSummary.tsx`, `CheckoutAgreement.tsx`, `OrderProductSummary.tsx` 작업 트리다. 주문 오류 미리보기를 PC 1440px·모바일 390px에서 열어 원가 취소선과 색상, 오류 문구 색상, 옵션 굵기의 계산값을 확인했다.

## Collection과 Featured 페이지 제목 (2026-12-01)

Collection은 `catalogHeading`의 The Future HOKA Black을 사용하며 PC 32px·41.6px, 모바일 24px·28.8px로 표시한다. Featured Best·New는 [HOKA Design의 Best 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)에 따라 PC Pretendard Bold 32px·38.4px, 모바일 The Future HOKA Bold 22px·22px을 사용한다. 제목 행의 열 간격은 PC 8px, 모바일 10px이다. 제목과 Breadcrumb 마지막 항목은 `Best` 또는 `New`로 표시한다.

Breadcrumb의 기본값은 `standard`다. Featured 네 화면에서 사용하는 `featured`는 PC·모바일 모두 The Future HOKA Medium 14px·500·21px을 적용한다. 항목 간격과 구분자 프레임에서 다음 라벨까지의 간격은 각각 4px이다. 출처는 `FeaturedProductResults.tsx`, `Breadcrumb.tsx`, `catalogHeading.recipe.tsx` 작업 트리다.

`featured`의 중간 라벨은 링크가 없어도 PC·모바일에서 검정으로 표시한다. 현재 페이지 라벨은 tertiary 색상 `#777`을 사용한다. 출처는 사용자 브라우저 코멘트와 `Breadcrumb.tsx` 작업 트리다. PC 1440px·모바일 390px의 남성 Best와 여성 New에서 두 색상의 계산값을 확인했다.

## Featured 상품 카드 컬러칩 (2026-12-01)

후속 Best·New 시안에 맞춰 모바일 상품 그리드의 좌우 여백을 0px로 조정했다. 카드 본문 좌우 여백은 10px이고 썸네일은 혼합 목록 이미지 비율 `371 / 464`를 사용한다. 본문 타이포와 단락 간격은 공통 정책에서 관리한다. 출처는 `FeaturedProductResults.tsx`, `ProductCard.tsx`, `ProductCard.recipe.tsx` 작업 트리다. [HOKA Design의 Best·New 수정 보드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design) · [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

PC 1440px·모바일 375px 및 390px에서 남녀 Best·New 네 경로의 좌우 여백, Breadcrumb 색상, 카드 타이포그래피의 계산값과 수평 넘침 여부를 확인했다. 모바일 남성 Best에서는 이미지와 본문 10px 간격, 본문 좌우 10px, 성별과 상품명 사이 2px, 상품 정보와 가격 사이 4px을 확인했다.

Best·New는 [공통 호버 규칙](#베스트와-신상품-카드의-컬러칩-표시-범위-2027-01-01)을 따르고 `listing` 프레임을 사용한다. 모바일에서 색상을 선택하면 대표 이미지가 바뀌고 상세 주소는 제공된 색상 경로 또는 대표 상품 경로를 사용한다. `thumbnailInteraction` 생략·undefined 및 `hover-image`는 보조 이미지를 사용한다. `color-chips`를 명시한 카드는 호버 시 대표 이미지를 유지한다.

### 신발 카드의 색상·발볼 요약 예시 (2026-12-04)

`ProductCard.variantSummaryDisplay`에 `colors-widths`를 전달하면 상품 데이터의 색상 수와 발볼 수를 표시한다. 각 수가 1이면 단수, 그 외에는 복수로 표기한다. 색상 단독과 조합의 첫 단어는 모두 대문자로 시작한다. `1 Color`, `2 Colors`, `1 Color, 2 Widths` 형식으로 표시한다. 색상 선택형 목록의 모바일 카드는 옵션 요약 문구 없이 칩만 표시하며 PC에서는 호버·포커스 미리보기를 사용한다. 관심상품·최근 본 상품의 요약 설정은 유지한다. 생략 또는 `undefined`는 기존 카드별 요약 표시를 따른다. PC 일반 상품목록과 BEST·NEW의 고정 예시는 첫 신발 카드에만 `colors-widths`를 지정한다. 출처는 `ProductCard.tsx`, `ProductListingPage.tsx`, `FeaturedProductResults.tsx`와 Featured fixture의 작업 트리다.

2026-12-04에 Codex가 Chromium PC 1440px와 모바일 390px에서 기본 상품목록과 남성·여성 BEST·NEW를 열어 각 목록에 신발 카드의 동시 요약 문구가 한 건씩 표시되는 것을 확인했다.

관심상품과 최근 본 상품의 첫 Speedgoat 7 GTX 예시는 `history` 카드의 기존 텍스트 영역에 `6 Colors, 2 Widths`를 표시한다. 발볼 수는 해당 예시에 준비한 Regular·Wide 옵션을 사용한다. 나머지 카드는 색상 수를 표시한다. 출처는 `ProductCard.tsx`와 `MyPageProductHistory.tsx`의 작업 트리다.

2026-12-04에 Codex가 Chromium PC 1440px와 모바일 390px의 두 화면에서 각 신발 예시 한 건과 색상 수만 표시하는 나머지 다섯 건을 확인했다. 최근 본 상품 빈 화면에 상품 카드가 없음을 확인했다.

일반 목록과 Featured는 추가 조회 감지용 `useListingLoadMore`를 공유한다. Featured의 운영 목록은 전달된 현재 상품 배열을 모두 표시하며 요청 중 상태, 실패 후 기존 목록·재시도, 완료 빈 목록을 구분한다. 출처는 `ProductCard.tsx`, `FeaturedProductResults.tsx`, `useListingLoadMore.ts`의 작업 트리다.

## 모바일 상세 드롭다운 외곽선 (2026-11-30)

공용 상세형 Dropdown의 모바일 시트는 목록 접기 버튼과 옵션을 #B3B3B3 1px 외곽선으로 묶는다. 접기 버튼의 브라우저 기본 테두리를 제거하고 버튼 아래 구분선은 #E9EAEB 1px로 표시한다. [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql) · [주문 결제 경계선](routing.md#주문-결제와-쿠폰-팝업-경계선-2026-11-30).

## 장바구니와 주문 결제의 공통 타이포그래피 (2026-11-30)

`ProductPrice`의 선택적 `web`은 PC 가격 블록에 Typography 스타일을 지정한다. 생략하거나 `undefined`를 전달하면 기존 variant의 글자 스타일을 사용한다. `AmountRow`의 선택적 `amountWeight`는 금액 전용 스타일을 지정한 행에서 숫자 굵기를 제어하며 기본값은 500이다. 금액 전용 스타일의 `amountUnitWeight`는 단위 굵기를 제어한다. 생략 또는 `undefined`이면 금액 전용 Typography variant에 지정된 굵기를 사용한다. 라벨은 `web`·`mo`·`labelWeight`에서 별도로 지정한다. 옵션 변경 모달 상품명 크기는 `CartDialogs`의 Typography에서 지정한다. [상품 카드 가격 표시 기준](#상품-카드-본문-공통-정책-2026-12-17)

모바일 쿠폰 조회에서 상품할인·장바구니 두 요약 라벨의 스타일은 CheckoutCouponDialog가 소유한다. [화면별 수치와 확인 범위](routing.md#장바구니와-주문-결제-타이포그래피-2026-11-30).

## 비활성 미선택 체크박스 (2026-11-30)

비활성 미선택 체크박스는 16×16px이며 배경 #E9EAEB와 1.5px #B3B3B3 테두리를 표시한다. 공용 Checkbox는 이 아이콘에 추가 불투명도를 적용하지 않는다. PC 1440px·모바일 390px 장바구니에서 아이콘 크기와 불투명도, SVG의 배경과 테두리, 활성 체크 표시를 확인했다. [HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0).

## 모바일 상품 쿠폰 선택 표시 (2026-11-30)

모바일 상세형 Dropdown에서 현재 선택을 표시하는 접기 버튼은 투명 배경이며, 실제 선택 행에는 #F7F7F9 배경을 적용한다. 선택 행 외 항목과 비활성 항목에는 선택 배경을 적용하지 않는다.

접기 버튼은 여러 줄 상품명과 금액을 상단에 정렬한다. 안내와 목록 사이 16px, 패널 하단 8px을 사용한다. 모바일 375px·510px·634px에서 클릭 후 재진입으로 선택 행 배경을 확인했고, 510px에서 방향키로 변경되는 선택 표시를 확인했다. [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql).

## 마이페이지 목록 탭 높이 통일 (2026-11-27)

러닝세션 신청내역과 상품리뷰는 `SegmentedControl variant="underlineList"`를 사용한다. 탭 높이는 PC 54px·모바일 44px이며, 비선택 버튼의 회색 1px 선과 선택 버튼의 검정 2px 선이 하단선을 구성한다. 모바일에서는 탭이 본문의 좌우 16px 여백을 상쇄한다. 기본 `variant`는 `default`이고, `underline`의 44px 규격은 유지한다. 출처는 사용자 브라우저 코멘트와 `SegmentedControl.tsx`, `ReviewsContent.tsx`, `RunningSessionEntriesContent.tsx` 작업 트리다.

Chromium PC 1440px·모바일 390px에서 신청내역 기본 화면과 작성한 리뷰 미리보기의 탭 위치·높이, 밑줄 색상·두께, 정렬 줄의 시작 좌표가 각각 일치하는 것을 확인했다. 신청내역 빈 목록 미리보기에서도 탭이 표시된다.

## SegmentedControl 단위 버튼 (2026-11-27)

`SegmentedControl`의 `variant` 기본값은 `default`다. 고객센터와 상품 상세 사이즈 가이드는 짧은 단위 라벨을 위해 `compactPill`을 명시한다. 이 표현은 Base UI Toggle 버튼에서 12px/600 라벨을 가로·세로 중앙에 배치하고 선택 버튼을 흰색으로 표시한다. 값을 관리하는 곳은 각 화면이다. [사용처와 실측](size-guide.md#고객센터와-상품-상세-단위-버튼-통일-2026-11-27).

## 공통 Alert 본문 크기 (2026-12-01)

공통 `ModalDialog`의 `alert` 본문 `message`는 PC 20px·모바일 18px으로 표시한다. `variant` 생략과 명시적 `undefined`에도 동일한 값이 적용된다. `messageSize`는 `confirm` 본문 크기를 선택할 때 사용한다. 제목과 보조 설명은 각 슬롯의 기존 스타일을 사용한다.

PC 2039px과 모바일 496px에서 러닝세션 결과 Alert 3종, 계정 잠금, 문의 주문번호 선택, 런칭 캘린더 휴대폰 번호 안내를 확인했다. 러닝세션 신청 확인의 `selection` 본문도 기존 16px으로 확인했다. 모달 타입 계약 테스트와 TypeScript가 통과했다. 출처는 사용자 브라우저 코멘트와 `ModalDialog.tsx` 및 각 사용처의 작업 트리다.

## 공통 모달 오버레이 (2026-11-27)

사용자 로그아웃 화면 주석에 따라 `ModalDialog.recipe.tsx`의 `alert`·`confirm` 가운데 팝업은 모바일에서 반경 8px을 사용한다. 공통 recipe의 variant와 mobilePresentation 조합이 소유하며 PC 반경과 전체화면·바텀시트·다른 variant의 기존 규격을 보존한다.

`ModalDialog`는 사용자 확정 기준에 따라 PC와 모바일에서 오버레이 불투명도 30%를 사용한다. 밝은 화면은 기본 `overlayTone="dark"`의 검정 `#000000`, 어두운 화면은 `overlayTone="light"`의 흰색 `#ffffff`를 사용한다. 오버레이는 기존 모달 포털의 스택 안에서 `z-index: -1`로 본문 아래에 배치되며 배경 블러와 `blurBackdrop` 옵션은 삭제했다.

출처는 `src/components/common/layouts/ModalDialog.recipe.tsx`, `src/components/common/layouts/ModalDialog.tsx`, [HOKA 디자인 시스템의 Overlay 안내](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0)와 후속 사용자 지시다. 색상과 쌓임 순서는 디자인 시스템을 따르고 불투명도 30%와 블러 삭제는 후속 지시를 적용했다.

검증(Codex, 2026-11-27)은 Panda 생성, 변경 파일 ESLint, TypeScript, Next.js 프로덕션 빌드를 통과했다. 프로덕션 미리보기에서 PC 1440px과 모바일 390px의 검정·흰색 오버레이 불투명도, 블러 제거, 팝업 쌓임 순서와 바깥 클릭·Escape 닫기 및 포커스 복귀를 확인했다. 상품 상세 공유 팝업을 연 채 1200·1199·1025·1024px로 바꿔도 30%와 쌓임 순서가 유지됨을 확인했다.

## 공통 Back to Top atom 분리 (2026-11-16)

전역 표시와 스크롤 제어를 `src/components/common/atoms/BackToTop.tsx`로 분리하고, `ShopShell`은 공통 셸 조합만 소유한다. atom은 56px 원형 버튼의 Figma 스타일과 표시 상태·상단 이동을 함께 소유하며, `arrow-up-regular` 18px 아이콘으로 축이 있는 위쪽 화살표를 표시한다. API·표시 데이터·라우트별 서비스 계약은 만들지 않는다. 출처: `BackToTop.tsx`, `Icon.assets.ts`, `arrow-up-regular.svg`, `ShopShell.tsx` 작업 트리와 [HOKA design system v1.0](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0), Codex, 2026-11-16.

## PDP 장바구니 추가 완료 팝업 제외 (2026-11-16)

기획 제외에 따라 `ProductDetailContent`의 장바구니 추가 완료 모달과 전용 상품·추천 표시 fixture를 제거했다. 옵션 선택용 `ModalDialog`와 일반 상품 상세의 로컬 선택 UI는 유지하며, 장바구니 CTA의 실제 요청·장바구니 갱신은 상품 상세 통합 소유자가 연결할 범위로 남는다. 출처: `src/app/products/[id]/_components/ProductDetailContent.tsx`, `src/app/products/[id]/productDetailPreviews.ts` 작업 트리, Codex, 2026-11-16.

## 공통 Dropdown PC 스크롤 잠금 해제 (2026-11-13)

`src/components/common/atoms/Dropdown.tsx`의 `BaseSelect.Root`에 `modal={false}`를 지정한다. 설치된 Base UI의 기본 modal=true에 따른 PC 페이지 스크롤 잠금을 해제하며, 기본/정렬 variant가 같은 설정을 사용한다. 모바일 선택은 기존 별도 ModalDialog 바텀시트를 유지한다. options/value/onValueChange와 서비스 연결 계약은 변경하지 않는다.

검증: 로컬 Ego 브라우저 PC1440px 상품 목록과 검색 결과에서 열기 전후 clientWidth1425px(스크롤바15px) 및 트리거 x좌표가 동일했다. 검색 결과1199/1200px에서도 열기 전후 폭·좌표가 동일했으며 1200/1440px에서 가로 넘침이 없었다. 1025px 전환 직후 측정은 레이아웃 안정화 전 값이 섞여 경계 검증 완료로 기록하지 않는다. PC 낮은가격순 선택 반영과 Escape 닫기, 모바일375px 퍼블리싱 가이드 정렬 시트의 배경 overflow:hidden, 과거순 선택 즉시 반영/닫기/포커스 복귀, 재열기 후 Escape 취소와 선택값 유지/포커스 복귀를 확인했다. 상품 목록·검색 결과 모바일은 기존 필터 내 정렬을 사용하므로 모바일 공통 Dropdown 시트는 가이드에서 검증했다.

## 배송지 목록과 입력 팝업의 국소 디자인 옵션 (2026-11-13)

공통 ModalDialog의 `address` 변형이 주문서 배송지 팝업의 640px 폭, 제목·본문 여백, 상단 2px 구분선과 180×48px footer 버튼을 소유한다. CheckoutShipping은 제목·표시 데이터·전환만 소유한다. 목록은 embedded AddressList와 주문서 전용 네 행 fixture를 사용하며 마이페이지 목록은 유지한다.

대상 ESLint와 Prettier를 확인했다. 전체 typecheck는 기존 `.next/types/validator.ts`의 삭제된 checkout preview 경로7개 참조로 실패했다. production build는 실행하지 않았다. 출처: 위 Dropdown 작업 트리와 설치된 `@base-ui/react/select/root/SelectRoot` 구현. 기록: codex/gpt-6, 2026-11-13T00:47:01Z. 기존 provenance와 draft 상태를 유지한다.

## HOKA Run Club 목록 스타일 보정 (2026-11-30)

`RunningSessionPage.tsx`의 레이아웃, 필터, 카드와 상태별 스타일은 같은 폴더의 `RunningSession.recipe.tsx`에서 관리한다. 기본 목록 제목은 PC 44px·모바일 28px에 굵기 900과 줄높이 30.72px을 적용한다. 소개 문구와 카드 제목, PC 열 간격 16px, 모바일 1열과 기존 필터 방식은 유지한다. 빈 목록은 기존 제목 스타일을 사용한다.

출처는 [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 HOKA Run Club 목록 프레임과 두 파일의 작업 트리다. Codex는 2026-11-30 KST에 콘텐츠 폭 1920px·375px에서 기본 목록의 계산 스타일, 여덟 세션과 빈 상태 직접 진입을 확인했다. [Launch Calendar·기획전 목록](routing.md#런칭-캘린더-feed와-기획전-스타일-보정-2026-11-30).

## PLP 결과 수와 상품 카드 타이포그래피 (2026-11-30)

상품 목록 결과 수는 PC·모바일 모두 14px/400/18.2px이다. PLP 카드의 성별, 상품명과 일반 판매가 숫자는 PC 16px/500/20.8px, 모바일 13px/500/18.2px이다. 시안의 카드 영문과 숫자에 지정된 Medium은 프로젝트의 500을 사용한다.

`ProductListingPage`가 PLP 그리드에 스타일을 적용한다. `ProductCard`는 할인 항목이 없는 목록형 카드의 판매가 숫자 요소에 `data-product-regular-price`를 제공한다. 검색 결과와 할인 금액은 기존 타이포그래피를 사용한다. 썸네일 비율, 상품 표시 데이터와 필터 구조는 기존 계약을 따른다.

Codex가 2026-11-30 KST에 PC 1920px와 모바일 375px 남성 트레일 러닝 목록에서 위 계산값, 상품 2개와 썸네일 실측을 확인했다. 같은 폭의 검색 상품명과 PLP 할인가 카드 취소선 가격의 기존 스타일도 확인했다. 출처는 [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 PC·모바일 남성 트레일 러닝 기본 프레임과 `src/components/catalog/ProductListingPage.tsx`, `src/components/common/molecules/ProductCard/ProductCard.tsx` 작업 트리다.

PLP와 검색이 공유하는 목록 전용 Panda 클래스와 스타일 객체는 [plp.recipe.tsx](../../src/components/catalog/plp.recipe.tsx)에서 관리한다. 필터, 색상, 가격 범위, 펼침 영역, 결과, 검색, 레이아웃, 프로모션을 같은 파일에서 각 역할별로 찾을 수 있다. `ProductListingPage`가 JSX 배치와 상태에 따른 스타일 선택을 담당한다. Codex가 2026-11-30 KST에 이동 전후의 생성 CSS 선택자별 선언 4,990개 일치를 확인했다. 브라우저에서 375·1920·2240·2560px의 2·3·4·5열, 1920·375px의 타이포그래피와 썸네일 크기, 모바일 필터 열기·닫기와 검색 상품명 스타일을 확인했다.

## 상품 목록 이미지 비율 복원 (2026-11-10)

상품 목록의 신발·의류 썸네일은 `ProductThumbnail.listing`에서 PC·모바일 모두 `371 / 464`를 사용한다. 목록에 삽입되는 홍보 카드의 이미지도 `ProductListingPage`에서 두 플랫폼 모두 같은 비율을 사용한다. 출처는 사용자 요청과 `src/components/common/molecules/ProductThumbnail.tsx`, `src/components/catalog/ProductListingPage.tsx`의 작업 트리다.

2026-11-10: 상품 상세의 사이즈 가이드 표·단위 선택 모달을 유지하며, 상품 정보 스펙 안내에는 공통 `HelpTooltip`을 사용한다. 팝업을 여는 자 아이콘은 16px이다. 출처: 작업 트리의 `src/app/products/[id]/_components/ProductDetailContent.tsx`.

## 상품 목록 이미지 정사각형 복원 (2026-11-10)

`ProductThumbnail`의 `listing` 상품 이미지 영역은 기본 `media.oneByOne` 비율을 사용한다. 371:464 세로 비율 지정만 제거했으며 캐러셀 `showcase`, `history`, `summary` 이미지와 카드 텍스트·간격은 유지한다. 출처: 작업 트리의 `src/components/common/molecules/ProductThumbnail.tsx`와 상품 목록 `ProductCard` 호출부.

러닝세션 목록 카드의 이미지 반경은 PC와 모바일 모두 0이다. 스타일은 공통 Card가 아닌 `RunningSessionPage.tsx`의 이미지 링크에서 관리한다. [러닝세션 디자인](running-session-design.md#신청-시작-알림-색상과-목록-이미지-모서리-2026-11-05).

Site Header의 장바구니 숫자는 기존 Typography의 `primary` 톤(`#000000`)을 사용한다. `NotificationIcon`의 `countTone`은 숫자에만 적용되며 기본 톤은 `inverse`다. [Site Header 시안](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=4041-3543).

## main 보고 비고 표시 (2026-11-04)

IA 필터 오른쪽의 [퍼블 변경사항 보고서] 버튼은208파일의 main 최종 변경을 모달로 보여준다. 개발담당자·변경사항은 rowspan으로 묶고 변경 파일 * Before / 변경라인 * After 열에서 이름변경 전후 경로를 나눈다. 일반 수정은 파일과 B/T 변경 줄을 보여준다. 동일 설명의 collapse 목록·커밋 작성자·기여 목록은 표시하지 않는다. 담당자 필터는 native Select이며 기존 검색·담당자·7열 IA 표·수동 비고는 보존한다.

상단은 날짜 Select·보고서 개발담당자 Select·보고서 버튼 순서다. 날짜/담당자 선택으로 보고 파일과 rowspan을 다시 계산하며 IA 목록 검색/담당자 필터와 독립적이다. 각 화면의 보고서 버튼은 모두 제거했다. 모달 제목에 날짜를 붙이고 날짜만 지정한 report URL은 전체 담당자, developer query는 특정 담당자를 표시한다. 닫기·새로고침·뒤로/앞으로 이동도 URL과 동기화한다.

사용자 요청으로 미등록된 선택 시트 닫기 아이콘 참조를 실제 등록된 hoka-action-xmark-regular로 고쳤다. selection20px/기본24px 크기와 닫기·포커스 계약은 유지한다. 이 로컬 후속 수정은 고정한 main B/T 보고에 섞지 않는다. 보고서에는 해결된 오류의 확인 필요 표시를 남기지 않는다.

출처: IaStructurePage.tsx·screenChangeHistory.ts·screenChangeHistory.generated.json·BottomSheet.tsx 작업 트리. [계약](routing.md#수동-main-변경-보고와-ia-이력-2026-11-04)과 [검증](../development/verification.md#main-변경-보고와-ia-이력-검증-2026-11-04)을 따른다. 기록: codex/gpt-6, 2026-11-04.

## 모바일 fullWidth 최대 너비 제한 원복 (2026-11-04)

사용자 요청으로 `ad5c4f5508c96bd633c221e3cd8acb811431fdd8`의 Button 변경을 원복했다. `fullWidth`는 기존처럼 부모 기준 `width: 100%`를 사용하며 모바일 전용 375px max-width와 `--button-full-width-mobile-max-width` 선언을 제거했다. 이전 최대 너비 기록은 적용 당시 이력이며 현재 규칙은 이 원복 기록을 따른다. 이전 약관 시트 등 진행 중인 변경은 유지했다. 변경 파일 ESLint·Prettier와 Panda 생성을 수행했고 생성 CSS에서도 해당 최대 너비 변수와 규칙이 제거된 것을 확인했다. 출처: `src/components/common/atoms/Button.tsx`와 지정 커밋.

## 이전 약관 확인 시트 시안 적용 (2026-11-04)

사용자가 [Figma 2639:44921](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2639-44921)을 기준으로 이전 약관만 확인 방식으로 확정했다. 이 결정이 이전 약관 즉시 선택 기록보다 우선한다. 공통 Dropdown은 즉시 선택·문의 유형 연속 선택을 유지한다. `PreviousTermsPicker` 모바일에 안내문과 확인 footer를 추가하고 라디오 변경은 초안만 갱신한다. 확인 시 기존 onSelect(id)/onClose를 호출하며 닫기/Escape는 마지막 확정값으로 초안을 복원한다. PC 확인 계약과 versions id/label·기본 날짜 fixture, 문서 조회의 호출 화면 소유권은 유지한다. 확인 버튼은 현재 options에 없는 선택값 또는 빈 options에서 비활성화된다.

선택 시트는 헤더 56px·상단/좌우 패딩 20/24px, 본문 패딩 24px, 안내문→목록과 Radio 항목 간격 16px, 닫기 Solid 아이콘 20px을 사용한다. `BottomSheet.contentClassName?: string`은 본문 스타일의 선택적 확장점이며 이전 약관에만 334px 높이를 전달한다. 본문은 flex 축소·내부 overflow를 유지한다. 확인 footer는 16px/16px/32px+safe area 패딩과 48px Primary 버튼을 사용하고 1px 구분선은 내부 shadow로 그려 시안의 96px 영역 높이를 유지한다. 기본/catalog의 기존 스타일은 유지한다. 일반 Dropdown은 같은 selection 간격을 쓰되 본문은 옵션 수에 맞추고 footer를 추가하지 않는다. 출처: `src/components/common/layouts/BottomSheet.tsx`, `src/components/common/molecules/PreviousTermsPicker.tsx`, Figma 2639:44923~44928.

검증: 375×812 본인인증 preview에서 헤더56·본문334·패딩24·항목16·아이콘20·footer96·버튼48px을 실측하고 화면 이미지를 비교했다. Windows 세로 스크롤바로 clientWidth는360px이었다. 날짜 클릭 후 유지/확인 후 부모 날짜 반영과 포커스 복귀, Escape 취소 후 재열기 확정값 복원을 확인했다. 375×360에서 본문164px/scrollHeight308px·overflow auto와 확인영역 하단360px을 확인했다. 열린 상태의1024→1025px 전환 후 PC 라디오7개·확인 반영도 확인했다. 회원가입에서는 날짜 선택 후 시트 유지와 확인 후 닫기를 확인했다. 회원가입 기존 전문 fixture는 선택 날짜를 본문에 출력하지 않는다. 일반/정렬/사용자/국가 Dropdown의 헤더56·패딩24·항목16·footer없음과 즉시 선택, 문의→상세 유형 선택 완료 및 console error없음을 확인했다. 변경 ESLint·Prettier·전체 typecheck·Panda 생성 통과. production build는 재실행하지 않았다.

## 모바일 문의 유형 연속 선택 (2026-11-04)

`/support/inquiries/new`의 문의 유형 선택 후 같은 모바일 BottomSheet에서 제목·Radio 옵션을 상세 유형으로 전환한다. 공통 Dropdown에 선택적인 `mobileNextSelection`(ariaLabel/options/value/onValueChange)을 추가하고 기존 InquiryCategoryFields가 상세 옵션·값·콜백을 제공한다. 문의 유형은 첫 선택 시 기존 onCategoryChange로 반영하며, 상세 선택 시 onDetailCategoryChange로 반영하고 닫는다. 상세 단계에서 닫으면 이미 선택한 문의 유형은 유지한다. 다음 단계 진입 시 해당 라디오에 포커스를 옮기고 완료 후 최초 문의 유형 트리거로 복귀한다. 상세 필드를 직접 열거나 PC에서 두 필드를 각각 선택하는 계약은 유지한다. 옵션과 서비스 정책은 문의 화면 소유자에 남기며 새 API/제출 흐름은 추가하지 않는다. 출처: `src/components/common/atoms/Dropdown.tsx`, `src/app/support/inquiries/new/_components/InquiryFormContent.tsx`.

508px에서 문의 유형→상세 유형 전환 시 dialog 하나가 유지되고 유형 반영·상세 선택/닫기/포커스 복귀, 동일 문의 유형 재선택 후 상세 전환·Escape, 상세 필드 직접 선택을 확인했다. 1440px 새로고침 후 PC 문의 유형 팝업 선택과 dialog 없음, console error 없음을 확인했다. 변경 ESLint·Prettier·전체 typecheck와 Panda 생성은 통과했다. 최소화된 브라우저 창으로 스크린샷 검증은 완료하지 못했다.

## Dropdown 열림 상태 제어 방식 고정 (2026-11-04)

기본 Dropdown의 모바일 시트 전환에서 Select.Root의 open을 PC undefined·모바일 false로 전달해 초기 hydration/플랫폼 전환 시 uncontrolled→controlled 경고가 발생했다. PC 팝업 열림 상태를 로컬 boolean으로 관리하고 PC/모바일 모두 open을 boolean으로 전달하도록 수정했다. 모바일은 기존 Radio 시트를 열고 PC는 onOpenChange로 팝업 상태를 갱신한다. 출처: `src/components/common/atoms/Dropdown.tsx`.

`/checkout/preview-delivery-request`를 556px로 직접 열어 모바일 시트 선택·값 반영을 확인하고 1128/1024/1025/556px 전환 및 새로고침에서 console error가 없음을 수집했다. 변경 파일 ESLint·Prettier·전체 typecheck는 통과했다.

## 기본 Dropdown 모바일 선택 시트와 결제 아이콘 복구 (2026-11-04)

사용자 확정에 따라 기본 폼 Dropdown도 모바일에서는 정렬 variant와 같은 BottomSheet selection·Radio 목록·16px 간격을 사용한다. 시트 본문을 기존 Dropdown 안에서 공유하며 기본 필드 트리거의 label/required/info·placeholder·hint/error·disabled·FormField 연결과 Base UI의 name/value/required 입력 소유권은 유지한다. 모바일 기본 필드는 팝업 열기 요청을 시트로 전달하고 PC의 기존 listbox 팝업은 그대로 사용한다. 기본 시트 제목은 ariaLabel, 정렬 시트 제목은 정렬이다. 옵션의 prefix 아이콘/이미지와 id/value는 유지하며 클릭·Enter·Space는 즉시 반영하고 방향키는 초안만 이동한다. 닫기/Escape 후 트리거로 포커스를 복귀시킨다. 기존 기본 폼 Dropdown 제외 기록보다 이 결정이 우선한다. 출처: `src/components/common/atoms/Dropdown.tsx`, `src/app/publishing-guide/_components/FormGuide.tsx`.

`/checkout`에서 결제 수단의 이전 동적 `radio-checked`/`radio-unchecked` 이름이 Icon 등록에 없어 `asset.mode` 런타임 오류가 발생했다. `CheckoutPayment.tsx`에서 현재 등록된 `hoka-radio-checked`/`hoka-radio-unchecked`로 교체했다. 결제 선택과 서비스 연결 책임은 변경하지 않았다.

검증: 375px 가이드에서 일반/사용자/국가 메뉴의 라디오 시트와 아이콘·국기 유지, 항목 선택/표시값 반영/닫기/포커스, 방향키 열기/Escape, disabled/invalid 속성을 확인했다. 1440px 기본 Dropdown은 옵션 3개의 listbox를 유지하고 선택값을 반영했다. `/checkout`은 PC1440px·모바일375px에서 결제 수단 6개와 등록 라디오 아이콘이 표시되고 오류 화면이 없는 것을 확인했다. 변경 파일 ESLint·Prettier·Panda 생성과 전체 typecheck를 통과했다. 이번 변경 후 production build는 실행하지 않았다.

## 이전 약관 더미 휠 제거 (2026-11-04)

사용자가 `/login/account-locked/verification/preview-previous-terms`의 모바일 휠을 더미 디자인으로 확정하고 공통 정렬 Dropdown 기준을 요청했다. 이 결정이 과거 휠 시안 적용 기록보다 우선한다. `PreviousTermsPicker`의 휠 스크롤·34px 스냅 행·중앙 배경·날짜별 확대/회색 단계를 제거하고 `Dropdown variant="sort"` 모바일과 같은 `BottomSheet appearance="selection"` 안의 기본 Radio·16px 항목 간격으로 표시한다. 같은 공통 선택기를 쓰는 회원가입 약관에도 적용된다. 날짜 fixture와 versions id/label 계약, PC 라디오 목록·확인 버튼, 모바일 활성화 즉시 onSelect/onClose와 finalFocus는 유지한다. 출처: `src/components/common/molecules/PreviousTermsPicker.tsx`, `src/components/common/atoms/Dropdown.tsx`.

375px 대상 URL에서 날짜 7개·16px 간격·휠 전용 DOM 제거를 확인했다. DOM click으로 2024-06-22를 선택해 부모 날짜 반영·시트 닫힘·이전 약관 보기 트리거 포커스 복귀를 확인했다. 1440px에서는 날짜 라디오 7개와 확인 버튼 표시를 확인했다. 최소화된 브라우저 창 때문에 스크린샷/실제 포인터 검증은 완료하지 못했다. 변경 파일 ESLint·Prettier·Panda 생성은 통과했다.

## PC 정렬 Dropdown indicator 시안 복구 (2026-11-04)

[러닝세션 신청내역 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1934-98095)의 Action(1934:98102)에서 정렬 트리거는 Body 3(16px, 1.3 행간, -2% 자간), 8px 간격, 14×14px Regular chevron이다. 공통 `Dropdown variant="sort"`의 PC indicator를 `sort-down-solid`에서 기존 `chevron-down-regular`로 바꾸고 아이콘 래퍼를 flex로 중앙 정렬했다. 기본 Dropdown indicator와 모바일 분기, 호출부의 사용자 지정 indicator/크기 옵션은 유지한다. 출처: `src/components/common/atoms/Dropdown.tsx`, `Icon.assets.ts`, Figma 1934:98105~98107.

1632×1252 PC `/mypage/event-entries`에서 14×14px 아이콘·8px 간격·16px/20.8px Pretendard·-0.32px 자간과 텍스트/아이콘 중심 일치를 실측하고 스크린샷을 확인했다. 과거순 선택·방향키 열기·Escape 닫기, 375px 모바일 시트의 최신순 즉시 선택도 확인했다. Panda 생성·변경 파일 ESLint·포맷 검사는 통과했다. 전체 타입 검사는 기존 `CheckoutPayment.tsx:103`의 미등록 라디오 아이콘 이름 때문에 실패했다. 기존 터치영역 최소 크기·음수 여백은 이번 시안 수정 범위에서 변경하지 않았다.

## 정렬 Dropdown 아이콘 계약 복구 (2026-11-04)

`Dropdown variant="sort"`의 PC 항목과 모바일 트리거에 남아 있던 `Icon src` 호출은 이름 기반 Icon에서 `asset.mode` 오류를 일으켰다. 라디오는 `hoka-radio-checked`/`hoka-radio-unchecked`, 모바일 화살표는 `chevron-down-regular`로 연결했다. 출처: `src/components/common/atoms/Dropdown.tsx`, `Icon.tsx`, `Icon.assets.ts`.

2026-11-04 브라우저에서 PC 1632px 여성 상품 메뉴 열기·낮은/높은 가격순 실제 목록 정렬·URL와 표시값 반영·방향키 열기·Escape 닫기와 포커스 복귀, 모바일 375px 약관 시행일 시트 열기·선택 즉시 반영을 확인했다. 변경 파일 ESLint는 통과했다. 전체 typecheck는 별도 `CheckoutPayment.tsx`의 미등록 `radio-checked`/`radio-unchecked` 이름 때문에 실패했다. 최소 크기와 여백은 변경하지 않았다.

## 선택 시트 즉시 반영 (2026-11-04)

최신 사용자 요청에 따라 모바일 정렬 Dropdown과 이전 약관 휠은 항목 클릭 시 선택값을 전달하고 바로 닫는다. Dropdown의 확인 footer를 제거했다. Radio의 `onOptionActivate`는 클릭·Enter·Space의 명시적 활성화를 전달하며 `onValueChange`의 방향키 이동과 분리한다. 현재 선택된 항목을 다시 활성화해도 닫히고, 방향키/휠 스크롤은 초안만 바꿔 시트를 유지한다. 닫기/Escape는 기존 값으로 복귀한다. 기본 Radio·PC 확인·상품 필터 내부 정렬의 기존 적용 버튼은 유지한다. 선택 콜백은 기존 로컬 표시 계약이며 API 요청을 추가하지 않는다.

375px 브라우저에서 정렬 라벨 클릭 후 과거순 반영/닫힘, 방향키 이동 후 열린 상태, Enter/Space 선택·기존 선택 재활성화와 포커스 복귀, 이전 약관 2024-06-22 클릭 후 부모 본문 표시/닫힘을 확인했다. 이전의 확인형 시트 관련 기록은 이 후속 결정 이전의 이력이다. 출처: Radio.tsx·Dropdown.tsx·PreviousTermsPicker.tsx 작업 트리와 사용자 요청(2026-11-04).

## 이전 약관 모바일 휠 시트 (2026-11-04)

[Figma 957:30161](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=957-30161)의 `957:30203`을 기준으로 PreviousTermsPicker 모바일을 중앙 선택 휠로 변경했다. 기존 날짜 ID·라벨과 PC 라디오 목록/확인 콜백을 유지한다. 시트는 기존 BottomSheet selection 표현을 사용하며 높이 336px·상단 모서리 20px·헤더 56px·좌우 24px, 가운데 행은 34px·#E8EDF3·8px 모서리·20px/26px/400 글자다. 주변 날짜는 16px이며 #777777/#B3B3B3 단계로 표시한다. 34px 단위 스크롤 스냅·클릭·방향키로 중앙 선택을 바꾼다. 목록 양 끝의 빈 공간은 실제 날짜 데이터 범위이며 시안의 반복 placeholder 날짜를 복제하지 않는다. 확인 버튼은 시안에 없어 모바일에 추가하지 않았다.

인증 약관은 PreviousTermsPicker를 본문 ModalDialog 내부에 배치해 뒤의 약관 전문을 유지하고 중첩 모달의 포커스/접근성을 연결한다. BottomSheet selection은 Base UI의 forceRender로 중첩 시에도 50% 검정 배경을 표시하며 finalFocus를 받아 부모의 이전 약관 보기 버튼으로 복귀한다. 기본 BottomSheet와 상품 필터의 기존 appearance는 유지한다. 모바일 휠의 명시적 선택은 onSelect(id)/onClose로 전달하지만 실제 버전 문서 조회는 구현하지 않는다. 연결 경계는 PreviousTermsPicker의 `[ 개발팀 바인딩 ]`에 기록한다.

소스: `src/components/common/molecules/PreviousTermsPicker.tsx`, `src/components/phone-verification/PhoneVerificationContent.tsx`, `src/components/common/layouts/BottomSheet.tsx` 작업 트리. 검증(Codex, 2026-11-04): 375px 직접 preview에서 336px 시트·56px 헤더·20px 선택 글자, 스크롤/방향키 선택과 50% 배경, Escape 후 부모 버튼 포커스를 확인했다. PC1440에서 라디오 7개·확인과 2024-06-22 선택 콜백·부모 본문 표시를 확인했다. 타입·변경 lint/포맷·Panda·의존 그래프 생성을 통과했다. 실제 날짜 fixture는 Figma의 반복 2021-01-24 placeholder와 다르다.

마지막 hoka-markup-handoff 점검에서 기존 Radio/BottomSheet 소유자·Panda 스타일·중첩 포커스·표시 fixture와 미구현 문서 조회 경계를 확인했다. 기존 폼/preview/계정 복구 검사 64개를 통과했다. 이번 휠 변경 이후 production build는 다시 실행하지 않았다. 기록: Codex, 2026-11-04T05:48:57Z.

## 공통 선택 UI와 정렬 variant (2026-11-04)

고객센터 약관의 시행일 선택도 TermsDocument의 자체 Popover/Radio 조합을 제거하고 `Dropdown variant="sort" popupAlign="start"`에 연결했다. 이용 약관·개인정보 처리방침의 name, 날짜 식별자와 로컬 selectedDate 소유자는 유지하며 표시 라벨은 기존 점 뒤 공백을 유지한다. PC는 공통 목록, 모바일은 정렬/확인 시트이며 본문 fixture는 날짜 선택으로 서버 조회하지 않는다. 출처: `src/app/support/terms/_components/TermsDocument.tsx` 작업 트리(2026-11-04).

검증: 변경 ESLint/Prettier·타입·Panda·화면 의존 그래프 생성을 통과했다. PC의 2026. 02. 01 선택과 475px 모바일 시트에서 그 값 유지·2025. 06. 02 확인 반영·`?tab=privacy` 보존을 확인했다. 이번 후속 변경은 미스테이징으로 남기고 기존 index를 유지했다. production build는 이 단순 호출부 교체 이후 다시 실행하지 않았다.

추가 단일 선택 UI 조사에서 상품리뷰 정렬의 native Select/별도 chevron 1곳을 찾았으며, 후속 사용자 요청에 따라 MyPageReviewSort 래퍼·전용 스타일·화살표를 제거하고 기존 MyPageReviewToolbar에 `Dropdown variant="sort" popupAlign="start" value={sort} onValueChange={onSortChange}`를 직접 배치했다. recent/oldest와 기존 상태 소유자는 유지한다. PC는 공통 선택 목록, 모바일은 정렬/확인 시트를 사용한다. PreviousTermsPicker의 가입·본인인증 두 소비자는 이미 Radio와 전용 확인 모달/모바일 시트 계약을 공유하므로 트리거 구조를 바꾸는 별도 범위가 필요하다. 주문 기간은 FilterTabs+직접 날짜 입력, 상품 옵션은 swatch/size 선택이어서 현재 표현을 유지한다. 일반 폼 선택은 이미 공통 Dropdown을 사용한다.

리뷰 후속 검증: PC에서 최근/오래된 구매순 두 항목과 시작점 정렬을 확인했다. 785px 모바일에서 PC 선택값 유지·확인 후 최근 구매순 반영·포커스 복귀·가로 넘침 없음과 내가 작성한 리뷰 탭의 2건 표시·정렬 유지도 확인했다. 변경 ESLint/Prettier·타입·Panda와 화면 의존 그래프 생성을 수행했다. native Select atom의 삭제는 범위에 포함하지 않았고 production build는 호출부 교체 이후 재실행하지 않았다. 이 후속 소스와 문서는 추가 스테이징하지 않았다.

후속 사용자 검토: sort 옵션의 마우스 오버 배경은 사용하지 않는다. 포인터와 키보드에 공통으로 적용되던 `data-highlighted` 배경을 제거하고 `:focus-visible` 외곽선으로 키보드 포커스를 표시한다. 기본 필드 variant의 hover는 유지한다. 출처: `src/components/common/atoms/Dropdown.tsx` 작업 트리와 사용자 브라우저 코멘트(2026-11-04).

`Dropdown.popupAlign`은 `start`/`end`를 받는다. 기본 선택 필드는 start, sort variant는 기존 end를 기본으로 유지한다. 콘텐츠 왼쪽에 배치된 신청내역 정렬은 `popupAlign="start"`로 트리거와 목록 박스의 왼쪽 끝을 맞춘다. 상품 목록의 오른쪽 정렬은 유지한다. 출처: Dropdown.tsx와 RunningSessionEntriesContent.tsx 작업 트리 및 사용자 브라우저 코멘트(2026-11-04).

사용자 확정 기준: 정렬 Dropdown은 PC의 현재 형태를 유지하고 모바일은 BottomSheet로 전환한다. 상품 목록 Sort는 예외로 별도 선택 시트를 만들지 않고 기존 모바일 필터 시트 내부의 Radio를 사용한다. 검색에만 제한하던 mobileSort 전달 조건을 모바일 전체로 확장해 `/products`에서도 필터 내부에 표시한다. 기존 선택 draft·적용 시 sort URL 반영·닫기 동작을 유지한다. 기본 폼 필드 Dropdown과 이전 약관의 별도 모달/시트는 이 정렬 전환의 대상이 아니다. 출처: ProductListingPage.tsx 작업 트리와 사용자 확정(2026-11-04).

모바일 정렬은 [BottomSheet 예시 1306:8028](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1306-8028)의 20px 상단 모서리·56px 헤더·24px 본문 패딩·하단 패딩 16/16/32px·48px primary 버튼을 기존 BottomSheet의 `appearance="selection"`에 구현했다. 문서 예시의 붉은 placeholder와 고정 본문 높이는 가져오지 않는다. 제목은 정렬, 버튼은 확인, Radio 항목 간격은 사용자 지정 16px이다. 열 때 현재 값을 초안에 복사하고 확인 시에만 값/콜백을 반영한다. 닫기/Escape는 초안을 적용하지 않으며 닫힌 뒤 트리거로 포커스를 복원한다. 선택 중 options가 교체되어 초안 ID가 사라지면 확인 버튼을 비활성화한다. `[ 개발팀 바인딩 ]` 주석은 Dropdown 소유자에 둔다. 소스: Dropdown.tsx·BottomSheet.tsx 작업 트리.

모바일 트리거는 [신청내역 1934:97645](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1934-97645)의 하위 `1934:97663`을 따른다. 기존 16px Pretendard/400·14px chevron-down·간격 8px·20px 표시 행을 유지하며 클릭 영역은 기존 최소 크기 변수로 확보한다. 외곽 테두리와 배경을 추가하지 않는다.

후속 실제 검증(2026-11-04, Codex): PC 신청내역에서 트리거와 popup의 왼쪽 좌표가 522px로 같고 hover 배경은 transparent, 키보드 focus-visible 외곽선은 solid임을 확인했다. 375px viewport에서 신청내역 시트의 제목/확인·헤더 56px·항목 gap 16px·버튼 48px·footer 16/16/32px을 측정했다. 과거순 선택 후 닫기→최신순 유지, 재진입 후 선택·확인→과거순 반영과 트리거 포커스 복귀, Escape 닫기를 확인했다. 모바일 상품 목록의 필터 안 정렬 4항목과 선택 후 적용 시 `sort=신상품순&gender=men` URL을 확인했다. 앞선 작업 당시의 모바일 미검증 기록은 이 후속 확인 이전의 이력이다.

후속 코드 검증: 변경 소스 ESLint·Prettier, 전체 타입·Panda·기존 폼/preview 검사 60개·Next production build(145개 정적 페이지)를 통과했다. 스테이징 시 기존 index와 무관한 working-tree 변경을 보존하고 현재 채팅 패치만 추가했으며 staged 공백·OKF 검사를 통과했다. 실제 API 연결은 이번 변경 범위가 아니다. 기록: Codex, 2026-11-04T05:25:07Z.

`Dropdown.variant="sort"`는 상품 목록 PC 정렬과 러닝세션 신청내역 정렬이 공유한다. 상품 목록의 전용 ProductSortDropdown/Disclosure와 신청내역의 개별 화살표·스타일을 제거했다. 값과 선택 콜백, 상품 URL 상태는 기존 화면 소유자가 유지한다. IA의 상품 분류·개발담당자 필터는 기본 Dropdown을 사용한다. 이전 약관은 확인 모달/모바일 시트 경계를 유지하며 PC와 모바일 모두 공통 Radio로 단일 선택을 표현한다. 모바일은 Radio의 custom 표현으로 기존 40px 날짜 행을 보존한다.

디자인 출처는 [정렬 트리거 1693:2201](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1693-2201)와 [정렬 목록 387:70509](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=387-70509)이다. 트리거는 16px 본문·14px 화살표·8px 간격, 목록은 최소 너비 130px·패딩 12px·옵션 간격 16px·1px #B3B3B3 테두리·4px 반경을 적용한다. 정렬 행은 20px이며 클릭 영역은 `max(20px, var(--touch-target-min-size))`로 확보하고 대칭 음수 세로 여백으로 레이아웃 높이를 유지한다. 기본 변수 24px에서는 위아래 -2px이다. 목록 행의 최소 클릭 높이는 기존 24px 접근성 기준을 유지한다. 기본 Dropdown의 필드·오류·disabled·모달 포털 계약은 유지한다.

작업 트리 출처: `src/components/common/atoms/Dropdown.tsx`, `src/components/catalog/ProductListingPage.tsx`, `src/components/common/molecules/PreviousTermsPicker.tsx`, `src/app/mypage/event-entries/_components/RunningSessionEntriesContent.tsx`, `src/app/screen-index/_components/IaStructurePage.tsx`, `src/app/publishing-guide/_components/FormGuide.tsx`. 가이드의 Sort 예시에서 공통 variant를 조작할 수 있다.

검증(Codex, 2026-11-04): 전체 lint·타입·Panda·Next production build(145개 정적 페이지), 기존 폼/라우트/preview 검사 62개를 통과했다. PC 브라우저에서 트리거 24px·본문 행 20px·세로 margin -2px·목록 너비 130px, 상품 정렬 URL 변경, 신청내역 과거순 선택, Escape와 트리거 포커스 복귀, IA 미지정 선택, 이전 약관 날짜 선택을 확인했다. 최소 클릭 변수의 임시 32px 변경에서는 트리거 32px·위아래 margin -6px·부모 레이아웃 높이 20px을 확인한 뒤 변수를 복원했다. 자동화 브라우저의 viewport 조절이 적용되지 않아 실제 모바일 viewport/시트 시각 검증은 완료하지 못했다. 플랫폼·서비스 계약과 API는 변경하지 않았다. 기록 시점: 2026-11-04T04:59:34Z.

## STATE 공통 사항의 상위 표시 (2026-11-04)

화면이 없는 D3 분류 행에서도 직접 하위 목록·상세가 공유하는 파일을 한 번만 표시한다. 주문배송 조회 D3는 공통 11개 파일을 표시하고 목록/상세 D4와 STATE에는 진입·고유 파일만 남는다. 취소/반품 D3도 해당 분류에서 따로 모으며, D2까지 과도하게 이동하지 않는다. 필터 결과가 자식 하나이면 그 화면에 파일을 다시 표시한다. 출처: screenConnections.ts의 getSiblingScreenSourceFiles와 IaStructurePage.tsx의 분류 파일·상속 표시. 기록: codex/gpt-6, 2026-11-04T03:56:26Z.

반복되는 상태 공통 파일은 각 화면의 상위 작업 파일 칸에 모으고 STATE 행에서는 제거했다. 화면 계층에서도 현재 표시된 상위 IA와 같은 파일은 하위 IA에 반복하지 않는다. 회원 정보 입력은 D3에만 공통 파일을 표시하고 D4·D5에는 고유 파일과 상태 링크를 유지한다. 필터로 상위 화면이 사라지면 현재 하위 화면에 파일을 복원한다. 진입 page와 상태 전용 파일은 해당 행에 유지한다. `_components/`·상품 목록 공용 파일의 기존 비고 배치, 상품 공통 수동 비고 묶음·담당자 필터·7열 표는 유지한다. 분류 기준과 출처는 [STATE 공통 파일](routing.md#state-공통-파일-상위-정리-2026-11-04), 실제 확인은 [검증 기록](../development/verification.md#state-공통-파일-정리-검증-2026-11-04)을 따른다. 기록: codex/gpt-6, 2026-11-04T03:47:45Z.

에러·최근 본 상품 빈 화면·마이페이지 주문 요약의 최신 가이드 적용값과 검증 범위는 [에러·빈 상태 가이드](error-empty-guide.md)에 기록한다. `EmptyState` page/content 옵션을 추가하며 기존 standard/minimal/plain 기본값은 유지한다. 작업 트리 출처: `src/components/common/atoms/EmptyState.tsx`, `src/components/common/organisms/SystemStatusPage.tsx`, `src/app/mypage/_components/MyPageProductHistory.tsx`, `src/app/mypage/_components/MyPageContent.tsx` (2026-11-04).

## IA 기본 상태·비고 배치 후속 정리 (2026-11-04)

모든 기본 페이지 링크를 하위 STATE 기본 행으로 이동하고 기존 WBS 기간 자리를 개발담당자로 바꿔 표를 7열로 정리했다. 담당자 링크는 Stack의 flex-start 정렬로 텍스트 폭에 맞추며, 별도 담당자 필터와 미지정 선택·초기화를 제공한다. 상위 화면 비고는 `_components/` 파일을 모아 표시한다. 상품 목록만 공용 구현·데이터 파일도 그 비고로 모아 상태 행을 page 진입 파일로 한정하며, 상품 상세와 다른 화면은 이 추가 정리에서 제외한다. 상품 목록·상세의 수동 비고 묶음 두 개만 상품 공통 D1 행으로 이동했다. 파일 표시와 다른 영역 비고는 해당 소유자에 유지한다. 상태 필터와 전체 접기 버튼은 제거하고 검색·담당자 필터와 개별 계층 접기는 유지한다. 아래 최초 8열/1450px 배치는 이 후속 7열/1300px 배치로 대체된다.

계약과 출처는 [기본 STATE와 담당자 필터](routing.md#기본-state와-담당자-필터-2026-11-04), 실제 검사 범위는 [변경 검증](../development/verification.md#ia-기본-state와-담당자-필터-검증-2026-11-04)을 따른다. 기록: codex/gpt-6, 2026-11-04T02:14:31Z.

## IA 담당자 열과 상태별 파일 표시 (2026-11-04)

IaStructurePage의 기존 두 행 표를 8열로 확장해 WBS 기반 개발담당자를 별도 열로 표시한다. 기존 수동 비고·상태 값·미리보기 URL·조회 필터와 다른 채팅의 24px 조작 영역 수정을 유지한다. SourceFiles와 ScreenDevelopers는 해당 페이지 모듈의 private 표시 컴포넌트이며, 상태 행별 파일과 담당자를 분리한다. 상세 계약과 WBS 출처는 [라우팅과 플랫폼](routing.md#ia-상태별-작업-파일과-개발담당자-2026-11-04)에 기록했다. 모바일은 표 내부 가로 스크롤로 1450px 최소 폭과 담당자 열을 탐색한다. 고정 상태 URL에 따른 파일 분류이며 실제 일일 변경 이력을 표시하는 기능은 이번 수정에 포함하지 않는다.

출처: src/app/screen-index/_components/IaStructurePage.tsx, screenConnections.ts, screenDevelopers.ts 작업 트리. 1506px PC·390px 모바일 표시, 138개 상태 행의 파일, 8열 rowspan/colspan 배치와 담당자 이름 검색을 브라우저에서 확인했다. 전체 제품 화면의 시각 회귀는 수행하지 않았다. 기록: codex/gpt-6, 2026-11-04T01:55:40Z.

## 장바구니 선택·품절 표시 (2026-11-02)

Figma PC 옵션 변경 `1985:76300`의 484px 패널에는 74px 컬러 썸네일 6개와 사이즈 버튼 5개가 한 줄씩 배치된다. `ProductOptionList`의 cart 레이아웃은 PC 6열로, `ProductSizeSelector`의 cart 레이아웃은 PC 5열·MO 4열로 설정했다. 공통 `SizeSelector`에 선택적 `mobileColumns`를 추가해 다른 호출자의 기존 열 수는 유지한다. 브라우저 PC에서 컬러 열 `74px` 6개와 사이즈 열 약 `90.4px` 5개, MO 375px에서 컬러 가로 스크롤과 사이즈 4열을 확인했다.

모바일 cart 컬러 목록은 기존 가로 폭을 유지하고 끝에 16px 빈 칸을 추가해 마지막 썸네일 뒤 여유를 만든다. 앞서 적용한 목록 폭 축소는 썸네일이 덜 보이게 해 제거했다. 브라우저 375px `/cart` 옵션 변경 화면에서 처음의 썸네일 노출과 목록 끝 스크롤 시 마지막 썸네일 뒤 빈 공간을 확인했다.

모바일 옵션 변경 모달의 내부 Grid는 `1fr`의 최소 콘텐츠 폭 때문에 375px 화면에서도 812px 열로 커졌다. 모바일 열을 `minmax(0, 1fr)`로 제한한다. Panda CSS 재생성 후 브라우저 375px에서 모달 375px, 내부 Grid 343px, 이미지 375px로 계산되고 문서 가로 스크롤 폭도 375px인 것을 확인했다. PC의 `300px minmax(0, 1fr)` 구성은 유지한다.

Figma PC 장바구니 `1797:47269`의 Wishlist 인스턴스 `2203:91405`는 14×14px 채움 하트다. 같은 디자인 시스템의 `heart` 컴포넌트에서 채움·실선 SVG를 추출해 `public/images/icon/wishlist-*.svg`에 두고 공통 `Wishlist`의 Font Awesome 하트를 교체했다. 장바구니 카드의 PC/MO 아이콘 크기는 모두 14×14px이다. 다른 `Wishlist` 호출자의 크기 prop과 기본 크기는 유지한다.

장바구니 본문을 읽을 때 흐름을 따라가기 쉽도록 단일 부모 `CartSelectionBar`를 `CartProductSection` JSX에 펼쳤다. PC/MO 상품 행은 구조가 달라 같은 파일의 `CartDesktopItem`과 `CartMobileItem`으로 각각 묶고, 목록에서 화면에 맞는 행을 고른다. 선택과 옵션 열기는 `CartProductSection`에서, 수량·관심 토글은 각 카드에서만 관리한다. 목록은 각 행의 값과 선택·옵션 이벤트 연결만 표시한다. 선택·관심·옵션 모달의 로컬 조작, PC/MO 마크업과 기존 Storybook의 `CartProductSection` 입력 계약은 유지한다. 추천 목록과 별도 preview URL이 사용하는 옵션 모달은 통합 범위에서 제외했다. 브라우저에서 PC 첫 상품 수량 1→2, 전체 선택 0/4→3/4와 MO 390px의 4개 행·0/4 표시를 확인했다.

Figma PC 장바구니 `1797:47269`과 `/cart`의 실제 렌더링을 대조해 PC 표의 2px 상단선·1px 하단선, 제목과 선택 영역 간격, 상품/수량/가격 헤더 정렬을 조정했다. PC 상품 행은 96px 이미지와 한 줄의 옵션·옵션변경, 하단 관심상품, 가운데 수량, 오른쪽 가격과 액션 열로 배치한다. 품절 투명도는 상품 내용·수량·가격에만 적용한다. 상품 목록 아래 안내문과 상품금액/배송비/결제예정금액 요약의 순서·선·간격을 시안에 맞췄다. PC 장바구니에서는 진행 단계를 숨기고 1132px 본문 폭을 사용하며, 공통 `OrderPageLayout`의 기본 단계/1100px는 유지한다. 하단 두 주문 버튼은 각각 180px이고, 기존 공통 `OrderRecommendations`의 portrait 표현은 262:328 이미지 비율·contain·PC 16px 상품 정보와 28px 제목으로 맞췄다. 이 표현은 주문완료의 동일 variant에도 적용된다. 고객센터 카드는 PC 시안의 28px 제목·34px/40px 안쪽 여백·연락처/운영시간 문구를 따른다. 준비된 4개 상품 fixture와 고정 합계는 유지해 시안의 3개 가시 행·상품명/이미지/가격과 차이가 있다. 모바일 행의 기존 구조는 유지했다. 브라우저 PC `/cart`에서 표·상품 행·이미지 로딩·금액 요약·주문 버튼·추천 상품·고객센터 카드를 확인했다. 모바일의 정밀 시각 검증은 별도다. 변경 TSX 전체 타입 검사에는 기존 `.next/types` 경로/상품 페이지 오류가 남고, 변경 파일 ESLint는 설치된 `eslint-plugin-perfectionist` 부재로 실행되지 않았다.

PC 상품 행의 `주문하기`는 검정 `primary` 버튼을 명시한다. `주문하기`·`품절`·`삭제하기`는 액션 열 가운데 80px 폭으로 맞춘다. 공통 버튼의 기본 variant에 의존하지 않는다.

모바일 하단 주문 액션은 `CartOrderActions`가 플랫폼을 확인해 모바일에서만 DOM을 반환한다. PC에서는 부모 `Stack`에 빈 자식이 남지 않아 마지막 gap이 생기지 않는다. 모바일 선택 상태 스토리도 같은 렌더링 조건을 사용한다.

후속 Figma `1976:61436`(MO 옵션), `1985:76300`(PC 옵션), `1985:77485`(MO 제한), `1985:77511`(PC 제한)을 반영했다. 옵션 변경은 PC 864px/MO 전체 화면, PC 이미지 300px/MO 전체 폭, PC 5열·MO 가로 스크롤 색상 74px, 두 화면 48px 하단 액션을 사용한다. 구매 제한 팝업은 PC 568px/MO 화면 폭에서 좌우 16px을 뺀 크기이며 20px 제목·14px 설명과 확인 액션을 표시한다. 옵션·제한 모달은 각각 PC/MO Storybook과 직접 URL에서 확인한다. 아래의 제한 팝업 제거 설명은 이전 기본 화면 정리 당시의 기록이며 이번 후속 시안에서 직접 미리보기 상태로 다시 추가했다.

장바구니 옵션의 사이즈 칩은 `SizeSelector`의 36px `medium` 크기를 사용하며 상품 상세의 40px `regular`는 유지한다. PC 옵션·제한 모달과 MO 제한 모달을 브라우저에서 열어 제목·버튼·레이아웃을 확인했다. MO 옵션 모달은 브라우저의 모바일 에뮬레이션 캡처가 페이지 전체 폭을 잘못 확장해 정밀 픽셀 검증은 완료하지 못했다.

Figma `1992:85202`·`1938:45809`·`1797:47269`의 기본/선택/PC 화면을 기준으로 고정 fixture의 기본 선택을 0/4, 품절을 1개로 맞췄다. PC/MO 선택 표기를 `전체 (선택/전체)`로 통일하고 괄호 숫자에 `body4 medium`을 사용한다. PC 기본 결제예정금액 `3,350,000원`과 MO 3개 선택 시안의 `1,236,500원`은 각각 고정 표시 예시로 두고 Storybook의 `3개 선택` 상태를 추가했다. 로컬 선택·수량 변경으로 금액을 다시 계산하지 않는다. 선택/품절 삭제 버튼의 활성 여부만 로컬 상태를 따른다. 품절 옵션 버튼은 비활성화되어 열 수 없던 수량 제한 시연 팝업과 해당 스토리를 제거했다. 기존 옵션 변경, 관심상품, 수량 조작은 로컬 UI로 유지한다. 작업 트리 출처: `src/app/cart/cart-preview.ts`, `src/app/cart/_components/CartProductSection.tsx`, `src/app/cart/_components/CartDialogs.tsx`, `src/stories/features/cart/CartPage.scenarios.tsx`, `src/stories/features/cart/CartPage.mobile.stories.tsx`. 브라우저 시각 검증은 아직 수행하지 않았다.

## 최근 본 상품 Figma 적용 (2026-10-30)

`/mypage/recent`와 `/mypage/recent/preview-empty`는 섹션 `2025:149807` 아래 PC 목록 `2025:149837`·빈 목록 `2025:150007`, MO 목록 `2025:151429`·빈 목록 `2025:151448`을 기준으로 한다.[^recent-figma-20261030] 작업 트리 출처는 `src/app/mypage/_components/MyPageProductHistory.tsx`와 `src/components/common/molecules/ProductCard/ProductCard.tsx`다. 기존 IA 183·직접 URL·모바일 stories 연결을 유지한다.

- 최근 목록 제목은 PC Pretendard Black 36px/1.2·하단 40px·2px 선, MO 22px/1.2다. PC는 최대 260px 카드 3열·가로 16px/세로 48px, MO는 전체 폭 2열·가로 8px/세로 40px다. 좁은 PC 캔버스에서는 열이 가용 폭에 맞게 줄어든다.
- 공통 카드의 기존 `history` 옵션을 재사용한다. PC 색상 썸네일 76px·MO 34px, 사진과 정보 사이 10px, 18px 찜 버튼을 사용한다. `Wishlist`의 history 호출에는 padding 0을 지정해 네이티브 버튼 padding 때문에 아이콘이 줄어들지 않게 한다.
- 빈 목록은 PC 제목을 유지하고 본문 위아래 240px, MO 제목을 숨기고 위아래 96px를 준다. 안내문은 12px/1.3·#777777이며 PC와 MO 빈 목록에서 상단 선과 16px 간격을 둔다. MO 정상 목록에는 선을 표시하지 않는다.
- `recentPreview`에 PC New/빨간색/전체 찜, MO Best/파란색/정상가 280,000원·판매가 240,000원/일부 찜을 명시한다. 사용자가 시안의 할인율을 유지하도록 확정했으므로 MO 미연결 fixture만 `discountLabel="20%"`를 전달한다. 금액에서 계산한 할인율과의 차이는 승인된 표시값이며 실제 상품 데이터에 추론 적용하지 않는다.
- `ProductCard.promotionTone`은 배지 표현, `discountLabel`은 준비된 할인율 문자열이다. 생략하면 기존 배지색·할인율 계산을 유지한다. 연결된 `histories.recent.items/liked`가 도착·교체되면 최신 항목을 그대로 표시하며 미연결 fixture의 배지·할인율·찜 상태를 덮어씌우지 않는다. 기존 조회/찜 요청·pending/error/재시도·추가 조회 소유권은 유지한다.

검증 기록: PC 36px 제목의 실제 `Pretendard-Black`, 상품명의 `Pretendard-Regular` 웹폰트를 확인했다. PC 1920px에서 카드 260×464.34px·18px 찜 아이콘·New #E10F00을 확인했다. 목록과 빈 목록의 직접 URL·PC/MO 화면·찜 토글, MO fixture의 20% 표시와 선택 배열을 확인했다. 모바일 Storybook은 22px 제목·상품 6개·20%를 표시한다. 1024/1025px에서 플랫폼이 전환되며 1025/1199px의 가로 스크롤은 기존 1200px PC 캔버스 정책이다. 1200px·1920px에서는 세로 scrollbar가 있어도 문서 가로 넘침이 없다. 관심상품 6개와 재입고 표도 정상 표시했다. 앱 공통 홍보 배너와 세로 스크롤바는 Figma 프레임과 별도이며 시안의 iPhone 상태바는 제품 UI에 추가하지 않는다.

변경 TSX ESLint·Prettier, 전체 typecheck와 Panda 생성은 통과했다. 전체 lint는 비대상 `src/app/login/find-account/_components/FindAccountContent.tsx`의 미사용 css와 `src/app/signup/complete/page.tsx`의 미사용 Stack 두 건으로 실패했다. Next/Storybook production build와 실제 서버를 통한 조회·찜 실패/재시도는 이번 디자인 검증 범위에 포함하지 않는다. 서비스 연결을 새로 구현하지 않았다. 작성·검증: Codex, 2026-10-30T08:36:29Z. 조사 시작 HEAD는 `44faf1e5aa491c2506db28d0741e3f27f782ad58`이며 위 소스의 동시 작업 변경을 보존했다.

[^recent-figma-20261030]: 제공된 최근 본 상품 섹션과 그 아래 PC/MO 기본·빈 목록 프레임, 2026-10-30 확인.

## 러닝세션 신청내역 Figma 실측 보정 (2026-10-30)

지정 섹션의 PC/MO 실측을 기존 소유자에 적용했다. 제목은 기존 36px/900·22px/900, 목록 제목은 PC headingKr8 22px/900·MO headingKr6 20px/600, 상세/날짜는 body3/body4 16px/14px와 4px 날짜 간격, 날짜색은 subtle(#4D4D4D)이다. 제목 뒤 간격 40/32px, 탭 높이 40/32px, 탭 아래 간격 40/24px, 행 padding 32/24px, 제목 행 28px·상세 간격 16px, 배지 padding 6px 8px를 적용했다. PC 취소 링크를 정보 우측 하단으로 옮기고 MO 다음 행 우측을 유지하며 link md(14px)를 사용한다. 96px 정사각 마스크 3종을 2배 PNG로 내보내 fixture에서만 사용하며 next/image sizes=96px를 유지한다. 모달은 기존 공통 Dialog를 사용하고 해당 화면에서 헤더 제목 높이·본문 padding·확인 문구를 보정했다.

브라우저에서 PC clientWidth 1920px의 844px 본문·96px 이미지, MO clientWidth 375px 및 360px의 표시와 document 가로 넘침 없음을 확인했다. MO 360px에서는 날짜가 자연 줄바꿈한다. PC 실제 글리프는 Pretendard Black/Regular이며 앱 layout의 로컬 face를 사용한다. 탭 신청완료 1건/전체 복귀, 정렬 과거순, 모달 Escape 닫기·취소 버튼 포커스 복귀, Empty 직접 URL의 0건, 취소 preview 직접 URL과 확인 후 목록 3건 유지도 확인했다. 런타임 홍보 배너 50px·Figma iPhone status bar·브라우저 세로 scrollbar 차이는 본문 구현과 구분한다. 공통 플랫폼·Storybook·실제 API는 변경하지 않았으며 별도 서비스 검증은 하지 않았다.

변경 파일 ESLint·Prettier, Panda 생성은 통과했다. 전체 typecheck는 비대상 AddressManagement.tsx의 Button union, ProductCard.tsx의 history variant, MyPageProductHistory.tsx의 secondary tone 오류로 실패했다. app-router 기존 검사는 production .next/server/app-paths-manifest.json 부재로 실행 실패했다. production/Storybook build는 이번에 수행하지 않았다.

출처: [Figma 신청내역 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1934-97644)의 PC `1934:98031`·MO `1934:97645`·모달 `1934:97736`, 위 두 작업 트리 파일과 `public/images/mypage/event-entries/`. 작성: Codex, 2026-10-30T08:21:19.889Z; 조사 기준 HEAD `44faf1e5aa491c2506db28d0741e3f27f782ad58`. 기존 개념의 source_revision은 이전 출처로 보존한다.

## 마이페이지 메인 디자인 반영 (2026-10-30)

Figma [마이페이지 메인 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1413-131325)의 기본 PC `1533:43644`·모바일 `1413:131326`, 주문 없음 PC `1480:36896`·모바일 `1480:36472`를 반영했다. 기존 1200px 프레임/좌우 34px 안에 PC 등급 카드와 240px 혜택 카드 두 개를 가로 배치한다. 카드 배경 #F7F7F9, PC 패딩 32px·모바일 20px 16px, 카드 간격 8px이다. 이름은 PC 36px·모바일 28px, ‘님’은 24px 본문, 섹션 제목은 PC 28px·모바일 22px이다.

PC 주문 표는 상품정보 가변 폭과 수량 158px·가격 200px·상태 170px, 헤더 세로 패딩 20px·행 32px·썸네일 96px을 사용한다. 메뉴는 PC 3열(가로 56px/세로 48px 간격)·모바일 1열(32px 간격), 제목 밑줄은 PC 2px·모바일 1px이다. 모바일 캐러셀 표시점 간격은 5px이다. 주문 없음은 ‘주문 배송 내역이 없습니다.’를 PC 16px·모바일 14px·#4D4D4D로 표시하고 세로 패딩 120px/64px, ‘전체 보기’ 숨김을 적용한다. 당시 로그아웃 버튼은 모바일 하단에 표시했다. 이후 2026-11-05 상단 로그아웃 보완에서 PC 버튼과 모바일 링크를 추가했다.

기존 회원/주문 fixture와 `MyPageDataContext.overview` 계약은 유지한다. 예시 관심상품 6건·주문 5건 및 공통 홍보 배너는 시안 수치로 덮어쓰지 않았다. 신규 API나 상태 URL을 만들지 않았다. 회원명 글리프에서 Pretendard Black 웹폰트를 확인했고 영문은 기존 layout의 HOKA 폰트 변수를 재사용한다.

검증: 2026-10-30 Codex가 두 URL을 375/1920px viewport에서 열어 hydration·폰트 로딩 후 위치/크기/테두리·이미지를 확인했다. Windows scrollbar 15px로 모바일 clientWidth 360px과 Figma 프레임 375px 차이를 구분했다. 캐러셀 2번째 선택, 로그아웃 모달 열기·Esc 닫기·버튼 포커스 복귀를 확인했다. 1024/1025·1199/1200 경계, 1200px 이상 가로 넘침 없음, 쿠폰 화면 breadcrumb 하단 32px 보존을 확인했다. 변경 파일 ESLint·Prettier, 타입, Panda, Next 빌드(119개 정적 페이지)를 통과했다. 전체 lint는 비대상 FormGuide의 미사용 TextInput 및 HelpTipsGuide import 정렬 오류로 실패했다. Storybook 빌드/명시적 플랫폼 스토리는 미실행이다.

작업 트리 출처: `src/app/mypage/_components/MyPageContent.tsx`, `src/app/mypage/_components/MyPageFrame.tsx`. 기록 시점: 2026-10-30T16:46:00+09:00. 사람의 디자인 승인 완료를 의미하지 않는다.

## 매장 목록 제목 16px 유지 (2026-10-30)

`StoreResults`의 매장명은 `heading10`과 기존 `weight="semibold"`로 16px·600을 표시한다. 20px H9와 16px H10을 구분한 공통 타이포 계약에 맞추고 정보 목록의 콘텐츠·배치·링크·데이터 계약은 유지한다. 작업 트리 출처: `src/app/support/store/_components/StoreContent.tsx`. 변경 파일 ESLint·Prettier를 통과했다.

## 퍼블리싱 가이드 import 정렬 (2026-10-30)

`ButtonGuide.tsx`, `FormGuide.tsx`, 퍼블리싱 가이드 `page.tsx`의 named import 순서와 atoms/molecules/organisms 그룹 사이 빈 줄을 ESLint 설정에 맞췄다. type-only import·클라이언트 지시문·컴포넌트 동작과 스타일을 유지했다. 전체 `npm run lint`가 오류 없이 통과하여 아래 폰트·필터 작업 당시 남았던 import 정렬 오류 8개를 해소했다. 작업 트리 출처: `src/app/publishing-guide/_components/ButtonGuide.tsx`, `src/app/publishing-guide/_components/FormGuide.tsx`, `src/app/publishing-guide/page.tsx`.

## 영문 폰트 연결과 타이포·PLP 필터 규격 (2026-10-30)

Panda `fonts.hoka`는 `var(--font-hoka, 'The Future HOKA'), Pretendard, Arial, sans-serif`를 사용한다. 앱에서는 RootLayout의 기존 `next/font/local` 변수를 읽고, 해당 변수가 없는 Storybook에서는 기존 전용 stylesheet의 `The Future HOKA` face를 사용한다. 폰트 파일·굵기·이탤릭·preload 설정과 fallback 순서는 유지한다.

`heading9`/`headingKr9`는 PC 20px·600, 모바일 16px(영문 500·한글 600)이다. `heading10`/`headingKr10`은 기존 H9의 16px·행간·굵기를 그대로 보존한다. 기존 상품 상세·주문·휴대폰 인증·회원정보·고객센터·ShopShell과 ContentHeader story의 명시적 H9 사용처를 H10으로 옮겼다. 자동 한글 전환은 두 자리 번호도 처리하며 두 가이드와 Typography scale story에 H10을 노출한다. 모바일 한글 H6는 20px·행간 24px을 유지하고 굵기를 600으로 변경했다.

`SizeSelector`의 기본 `size="compact"`는 최소 높이 32px이다. 상품 상세·장바구니는 `ProductSizeSelector`를 통한 간접 사용처가 있으므로 `size="regular"`로 기존 40px을 명시한다. PLP의 선택된 색상 스와치는 외곽 38px·테두리 1px·안쪽 32px이며 미선택 36px과 선택·키보드 동작은 유지한다. 공통 컨테이너는 기존 1532px이다.

작업 트리 출처: `panda.config.ts`, `src/components/common/atoms/Typography.tsx`, `src/app/publishing-guide/_components/TypographyGuide.tsx`, `src/components/common/molecules/SizeSelector/SizeSelector.tsx`, `src/components/common/molecules/ProductOptionSelectors/ProductSizeSelector.tsx`, `src/components/catalog/ProductListingPage.tsx`와 H10으로 변경한 기존 사용처.

검증 (2026-10-30, Codex): 변경 TSX/Panda 설정 ESLint·Prettier, 전체 타입 검사, Panda 생성과 최종 Next/Storybook production build를 통과했다. 앱과 production 서버에서 영문 제목의 계산 family가 `hoka`이며 CDP에서 커스텀 폰트의 실제 글리프 사용을 확인했다. 폰트 내부 family/PostScript 이름은 `.`으로 표시되어, 생성된 Regular·Medium·Bold·Black 파일을 제공된 HOKA 원본과 SHA-256으로 대조해 모두 일치함을 확인했다. Storybook의 명시적 PC/MO scale은 기존 `The Future HOKA` 등록으로 렌더링되며 H9 20/16px, H10 16/16px과 한글 H6 36px·900/20px·600·24px 행간을 확인했다. 실제 PLP와 production PLP에서 PC/MO 사이즈 32px·선택 스와치 외곽 38px·선 1px·내부 32px·PC 컨테이너 1532px을 측정했다. 상품 옵션 Detail·Cart story는 모두 기존 40px을 유지했다. 당시 남았던 전체 lint의 import 정렬 오류 8개는 후속 퍼블리싱 가이드 import 정렬 작업에서 해소했다. 라우트·상태·요청 계약 변경은 없다.

## 작성한 리뷰 목록 원복과 탭 위치 통일 (2026-11-27)

내가 작성한 리뷰의 상품명·구매일·옵션과 별점·리뷰, 2건 표시, 더보기 및 PC secondary·모바일 primary 수정 버튼을 시안 적용 전으로 복원했다. 행의 위아래 여백은 PC·모바일 16px을 사용한다. 작성 가능한 리뷰의 행과 데이터는 최근 시안 상태를 유지한다.

두 탭은 상품리뷰 제목, breadcrumb, 정렬·건수 줄과 공통 SegmentedControl의 PC 54px·모바일 44px 높이를 함께 사용한다. 밑줄 스타일도 동일한 규칙으로 적용해 탭을 전환할 때 정렬 영역과 첫 행 시작 위치가 이동하지 않는다. Chromium PC 1462px·모바일 375px에서 양방향 탭 전환 시 제목·탭·정렬 줄·첫 행의 y 좌표가 같은 것을 확인했다. 작성한 리뷰의 16px 위아래 여백과 수정 팝업 닫기 후 포커스 복귀를 확인했으며, 직접 미리보기에서도 같은 행이 표시된다. 출처는 사용자 원복 요청·브라우저 코멘트와 `src/app/mypage/reviews/` 작업 트리다.

## 상품리뷰 목록 PC·모바일 시안 반영 (2026-11-27)

화면 제목은 PC 32px·모바일 22px의 Bold 700이다. 공통 SegmentedControl의 리뷰 탭 높이는 PC 54px·모바일 44px이며 선택 700·미선택 400을 사용한다. 본문 상품 이미지는 96px 정사각형이다. PC 구매일은 오른쪽에 독립적으로 배치하고, 모바일 구매일은 상품명 위에 표시한다. 작성 리뷰는 PC에서 가격·상품 평점과 리뷰 요약을 분리하고 모바일에서는 옵션·상품 평점·한 줄 리뷰를 이미지 옆에 배치한다. ‘리뷰 작성’과 ‘수정하기’는 공통 primary 버튼이며 모바일에서는 행 너비를 채운다. 더보기는 작성 가능한 리뷰에 표시한다. 최신 브라우저 코멘트에 맞춰 PC 작성 리뷰 행의 위아래 여백을 16px로 적용한다.

표시 fixture는 작성 가능 PC 3행·모바일 7행, 작성한 리뷰 양쪽 2행이다. 정렬 옆 표기 건수는 두 플랫폼의 원본 시안을 따른다. 상품 평점과 작성자의 리뷰 별점을 별도로 표시한다. 썸네일 관심상품 토글과 리뷰 팝업은 화면에서 확인할 수 있으며 실제 저장과 추가 조회는 연결되어 있지 않다. 출처는 `src/app/mypage/reviews/` 작업 트리, 사용자 버튼 코멘트와 [HOKA 상품리뷰 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이다.

Chromium PC 1920px와 모바일 375px의 두 탭에서 제목·탭·96px 이미지·40px 버튼을 실측했다. PC 작성 목록의 이미지 위 여백 16px과 행 높이 131px, 모바일 작성 목록의 행 높이 213px을 확인했다. 양쪽 목록의 가로 넘침이 없었고, 탭 전환, 정렬 선택, 두 빈 화면, 관심상품 토글과 수정 팝업의 Escape 닫기 및 포커스 복귀를 확인했다. 변경 TSX ESLint·Prettier, TypeScript, Panda 생성과 라우트·IA 링크 검사 18개를 통과했다.

## 상품리뷰 디자인 목록과 STATE (2026-10-30)

사용자 첨부의 작성 가능한 목록·작성 가능한 리뷰 없음·작성한 리뷰 목록을 반영했다. `MyPageReviewsContent`가 상품리뷰 h1과 탭·정렬·건수·목록을 소유한다. h1은 모바일에서 접근성 트리에 유지하며 시각적으로 숨긴다. 작성 가능 목록에는 표 헤더 없이 상품명/옵션과 PC pill 작성 버튼·MO 구매일/텍스트 링크를 표시한다. 작성한 목록은 PC 상품정보/평점/리뷰 열과 수정 버튼, MO 구매 정보 아래 별점·본문으로 표시한다. 더보기는 PC 160px/MO 전체 폭이다.

`ReviewStatePreview`의 ready-list/written-list는 서비스 요청 없는 고정 fixture다. 작성 가능 10건, 작성한 목록 PC 1건·총 62건·1/10, MO 2건·총 2건·더보기 없음은 독립적인 디자인 값이다. `reviewListPreview.writtenMobile`이 모바일 작성 목록의 총 건수와 더보기 표시를 명시한다. 미연결 더보기는 외형을 유지한 비활성 버튼이다. 기존 작성·수정·고정 오류 preview는 보존한다. `ReviewListEntry.product`의 선택 표시값 gender/price는 실제 응답에 없으면 만들어 표시하지 않는다. 운영 ready/written/save 연결·요청 상태의 책임은 기존 페이지와 MyPageDataContext에 유지한다.

IA 191의 기존 `previewRoutes`를 통해 STATE 행이 자동 표시되므로 표 렌더러는 바꾸지 않았다. 신규 `/mypage/reviews/preview-ready`, `/mypage/reviews/preview-written`과 기존 `/preview-empty`를 디자인의 세 상태로 연결한다. 기존 빈 작성목록·작성·수정·입력 오류 링크도 유지한다. WEB에 세 디자인 상태 story를 추가하고 기존 MO에 작성한 목록을 추가했다. 각 story는 ShopShell의 명시적 web/mobile 플랫폼을 사용한다.

2026-10-30 후속 실측 적용: [Figma 리뷰 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1487-38311)의 PC 기본 `1487:39447`·작성 `1563:32191`·Empty `1563:31449`, 모바일 기본 `1487:38312`·작성 `1487:38397`·Empty `1487:38387`을 읽어 적용했다. PC 본문 844px·탭 42px, 모바일 전체 폭 탭 32px, 탭/도구 간격 PC 40px·MO 32px, 도구 하단 16px이다. 작성한 표는 844px 기준 340/120/300/84px 열 비율, 20px 헤더/32px 행 세로 패딩·96px 이미지이며 좁은 PC 본문에서는 열 비율을 축소한다. 모바일 이미지는 64px, 별은 16px·간격 4px, 본문은 PC 14px/MO 12px 한 줄 말줄임이다. 정렬은 기존 native Select에 14px `chevron-down-small` 에셋을 배치해 키보드 동작을 유지한다. Empty 문구는 ‘작성 가능한 상품이 없습니다.’ 16px·#4D4D4D, PC 세로 203px/모바일 탭 아래 96px 간격이다. 기존 상품명·옵션·리뷰 내용·평점·구매일 fixture와 기본 화면 건수/저장 계약은 유지한다.

검증(2026-10-30, Codex): 세 URL의 PC 1920px/MO viewport 390px(clientWidth 375px) 직접 진입과 폰트 로딩 후 크기·이미지·간격을 확인했다. 실제 글리프는 한글 Pretendard Regular, 영문은 기존 HOKA face(내부명 `.`)를 사용했다. 명시적 WEB/Mobile 작성 목록 스토리도 1/2건·탭 42/32px을 표시했다. 탭 전환·정렬·수정 모달 열기/Esc 닫기·행 버튼 포커스 복귀와 screen-index 상태명/URL을 확인했다. 변경 파일 ESLint·Prettier, 타입, Panda, 최초 Next 빌드와 최종 Storybook 빌드, 기존 라우트/preview 연결 검사 7개를 통과했다. 정렬 아이콘 경로 보완 뒤 마지막 Next 빌드는 동시 수정된 비대상 ProfileContent.tsx:301의 secondary 버튼/size="sm" 타입 오류와 RunningSessionEntriesContent.tsx:192·196의 Typography tone="secondary" 타입 오류로 실패했다. 최초 통과를 최종 전체 작업 트리 통과로 간주하지 않는다. 전체 lint는 비대상 FindAccountContent·signup complete의 미사용 import 및 HelpTipsGuide 정렬 오류 5개로 실패했다. 공통 배너·로그인 fixture·Windows 세로 scrollbar 차이는 시안 본문과 구분했다. 실제 리뷰 저장 API 검증은 이번 변경 범위가 아니다.

작업 트리 출처: `src/app/mypage/reviews/_components/MyPageReviewsContent.tsx`, `ReviewStatePreview.tsx`, `reviewFixtures.ts`, `src/app/screen-index/screenConnections.ts`, 리뷰 WEB/Mobile stories. 실측 기록: 2026-10-30T17:12:00+09:00. 사람의 최종 디자인 승인을 뜻하지 않는다.

검증: PC/MO에서 작성 가능 10건/Empty/작성 목록 PC 1건·MO 2건과 제목·PC 열 구분·MO 별점/본문을 확인했다. mobile body 판별 이후 document scrollWidth/clientWidth=360/360으로 가로 넘침 없음을 확인했다. screen-index의 STATE 행과 상태명/URL 검색, 작성한 목록 보기 링크의 새 창 직접 진입을 확인했다. 타입·변경 파일 ESLint/Prettier·Panda·그래프 생성을 통과했다. 새 Storybook story는 타입으로 확인했으며 전체 Storybook·production build는 실행하지 않았다. 검증 중 종료된 로컬 개발 서버를 재시작했다.

출처: 위 review 컴포넌트·fixture·stories와 `src/app/mypage/reviews/reviews.types.ts`, `preview-ready/page.tsx`, `preview-written/page.tsx`, `src/app/screen-index/screenConnections.ts` 작업 트리, 사용자 첨부 디자인. 작성: 2026-10-30 (Asia/Seoul).

## 마이페이지 최종 공통 프레임 (2026-10-30)

사용자가 러닝세션 신청내역의 레이아웃을 마이페이지 대메뉴의 최종 디자인으로 확정했다. breadcrumb·외곽 폭·PC 본문 그리드와 모바일 여백은 `MyPageFrame`이 소유하며, 신청내역의 별도 프레임을 제거하고 공통 프레임으로 복귀했다. PC 외곽은 `min(calc(100% - 64px), 1532px)`, 내부는 1200px/좌우 34px, 사이드바 190px/간격 98px이다. 모바일은 16px 여백과 숨긴 사이드바를 사용한다. 활성 링크는 검정 밑줄이며 메뉴는 구매내역·상품내역·MY HOKA·Q&A·계정관리로 구성한다.

`/mypage` 메인만 기존 `layout="centered"` 옵션으로 사이드바를 생략한다. breadcrumb는 메인과 모든 하위 화면에서 동일한 외곽 프레임에 한 번 렌더링하며, 메인에서도 좁은 본문 안으로 들어가지 않는다. 기존 640px 중앙 프레임을 없애고 공통 내부 폭으로 표시한다. 화면별 상세 콘텐츠·요청 상태는 각 소유자에 유지한다.

주문·취소반품의 `OrdersLayout`과 결제수단·환불계좌·멤버십 활동·친구추천도 `MyPageFrame`으로 연결했다. 공통 `SidebarNavigationLayout`의 다른 도메인 사용처는 수정하지 않았다. 하위 화면 자체의 제목·폼·카드 패딩은 이번 공통 프레임 변경에서 일괄 수정하지 않는다.

검증: 메인 main 1개/aside 0개, 주문·멤버십 활동·결제수단·환불계좌 main 1개/aside 1개를 확인했다. 같은 PC viewport에서 메인과 주문 breadcrumb x=32/y=162, MO에서 메인과 상품리뷰 breadcrumb x=16/y=126이 일치했다. 신청내역·쿠폰에서도 공통 메뉴와 검정 밑줄을 확인했다. 공통 플랫폼 판별과 centered 사용처 1곳을 보존했다.

출처: 위 프레임·메뉴·주문 파일과 `src/app/mypage/event-entries/_components/RunClubEntriesContent.tsx`, `member-activity/page.tsx`, `payment-methods/page.tsx`, `refund-account/page.tsx`, `referral/_components/ReferralContent.tsx` 작업 트리. 사용자 확정 및 작성: 2026-10-30 (Asia/Seoul).

## 마이페이지 PC 공통 제목 (2026-11-26)

`MyPageFrame`의 `sidebar` 레이아웃은 PC에서 `SideNavigation`의 `titleWeb="h10"`으로 ‘마이페이지’를 22px·700으로 표시한다. 본문 영역의 기존 `h1`은 32px·700을 적용한다. 공용 `SideNavigation`의 `titleWeb` 생략 기본값은 `h8B`이며 모바일 사이드바 표시와 본문 타이포는 기존 설정을 따른다.

출처는 사용자 브라우저 댓글·공통 적용 요청과 `src/app/mypage/_components/MyPageFrame.tsx`, `src/components/common/layouts/SidebarNavigationLayout.tsx` 작업 트리다. Codex가 PC 1440px에서 리뷰·주문·반품·상품내역·쿠폰·러닝세션·회원정보·배송지의 본문 `h1`과 사이드바 제목을 확인했다. PC 1240px에서 리뷰 등 표본과 고객센터 `SUPPORT` 28px·900을 확인했다. 모바일 390px에서는 리뷰·주문·배송지의 기존 22px·900 제목과 숨겨진 사이드바를 확인했다.

## 장바구니·로그인 마크업 확인 기준 (2026-10-30)

사용자 요청에 따라 두 화면은 기본 마크업과 고정 상태를 확인하는 인계 방식으로 전환했다. 주문·삭제·옵션 확인·로그인·소셜 로그인은 서비스 동작 없이 표시하며, 주문 액션의 동적 checkout href를 제거했다. 일반 탐색 링크는 유지한다. 장바구니 체크·수량·관심상품과 모달 선택/닫기, 로그인 입력·비밀번호 표시·체크·도움말은 로컬 UI로 유지한다. 고정 단품/행 금액과 합계는 조작으로 재계산하지 않는다.

Storybook은 실제 기본·상태별 라우트를 사용한다. 기존 인증 성공·형식 검증·옵션 저장 시나리오는 입력 유지·고정 오류·금액 고정·저장 없는 모달 닫기 검증으로 대체했다. 품절 표시는 명시적인 fixture의 `soldOut`으로 확인한다. 다른 화면이 사용하는 공통 폼·버튼·상점 계약은 변경하지 않았다. 검증 결과와 시각 대조 한계는 [검증 기록](../development/verification.md#장바구니로그인-마크업-단순화-검증-2026-10-30)을 참고한다.

## 페이지 전용 UI 배치 (2026-10-30)

페이지 전용 보조 컴포넌트는 해당 라우트의 `_components/`에 배치한다. 이 규칙은 단일 부모 컴포넌트의 부모 모듈 통합 규칙의 예외다. 관련 내부 부품은 한 모듈에 함께 두고 새 전달용 래퍼는 만들지 않는다. 이번에는 30개 페이지의 41개 모듈을 분리했으며 JSX·Panda 스타일·콜백·바인딩 주석을 보존했다. 공통 컴포넌트와 이미 적합한 가이드 페이지는 변경하지 않았다. [범위·검증·한계](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/page-private-components-2026-10-30.md)를 참고한다.

## 디자인 가이드 폰트명 타입 오류 수정 (2026-10-29)

DesignGuideTypography의 getTypographyValues에서 figmaTypographyVariants에 존재하지 않는 fontFamily='mono' 비교를 제거했다. 현재 정의인 korean은 Pretendard, hoka는 The Future HOKA로 표시한다. 운영 Typography 정의·폰트·스타일은 변경하지 않는다. 작업 트리 출처: src/components/screen-index/DesignGuideTypography.tsx. 전체 npm run typecheck, 변경 파일 ESLint와 Prettier 검사를 통과했다.

## IA 보조 설명 정리 (2026-10-29)

사용자가 요청한 시안 반영·현시안 반영·연동 대기 문구를 IA 보조 비고 데이터에서 제거했다. 원본 비고·작업 파일 배지·두 행 표와 상태 표현은 유지한다. [범위](routing.md#ia-반영연동-설명-제거-2026-10-29).

## IA 비고의 날짜별 목록 표시 (2026-10-29)

비고/이슈는 날짜별 `li`와 날짜 없는 경로 안내 항목으로 나누고 중복 메모를 제거해 표시한다. 로컬 Panda 스타일로 원형 목록 기호·16px 들여쓰기·부모 gap 4px과 긴 경로 줄바꿈을 적용한다. 데이터·검색·공통 컴포넌트 계약은 유지한다. [동작과 실제 확인 범위](routing.md#ia-비고의-날짜별-목록-표시-2026-10-29). 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx.

## IA 디자인 조사 상태와 퍼블리싱 수정 표시 (2026-10-29)

IA 디자인은 수급·미수급·수정예정, 퍼블리싱은 기존 완료·진행중·대기에 수정 상태를 추가했다. 수정예정/수정 배지는 로컬 Panda 황색 계열이며 PC/MO 필터는 독립적이다. `PlatformProgress` 스토리는 실제 작업 현황과 구분되는 디자인 수정예정·퍼블리싱 수정 예시다. 두 행 표·파일 배지·공통 UI 계약은 유지한다. 수급은 현재 확인한 Figma 프레임 목록에서 결정하며 퍼블리싱 완료와 독립적이다. [디자인 출처와 시각 비교 제한](ia-design-audit.md).

작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx, src/app/screen-index/storybookLinks.ts, src/stories/features/screen-index/IaStructurePage.stories.tsx. 이번 변경에서 상태 owner를 복제하거나 신규 상태 저장 API를 만들지 않았다.

## 컴포넌트 소유권·래퍼 정책 정리 (2026-10-28)

본 채팅의 ContentHeader/TextFormField 직접 사용과 부모 옵션 통합, 공유 작업 트리·OKF에 나타난 ModalDialog 액션 통합·미사용/스토리 전용 정리·MyPageFrame 레이아웃 확장을 분석해 AGENTS.md와 component-reusability 스킬을 갱신했다. 관찰한 구현과 각 작업의 기존 검증 기록을 근거로 삼았으며 진행 중인 사이드 작업의 모든 대화나 미실행 검사를 확인한 것으로 간주하지 않는다.

- 기본값·props 전달만 하는 래퍼는 기반 컴포넌트 직접 사용, 실제로 공유하는 선택적 표현·상호작용은 적절한 기존 소유자의 작은 typed 옵션, 단일 운영 부모는 부모 파일 내부 통합으로 구분한다. 여러 소비처나 파일 길이만으로 별도 래퍼를 정당화하지 않는다.
- 미사용·스토리 전용 구현은 별도 분류하고 승인된 범위에서 참조와 유효한 시나리오를 확인해 정리한다. 파일 수만 줄이려고 구현을 복제하거나 삭제한 래퍼를 preset·호환 파일로 재생성하지 않는다.
- 기본 모드와 custom 슬롯·네이티브 폼·접근성·제네릭 값·상태 수명·PC/MO 값을 보존한다. 대체 옵션의 배타성, 소유자별 공통 breadcrumb·레이아웃, 중첩 Panda 추출과 객체 단계의 스타일 병합을 작업 판단 기준에 연결했다.
- 공유 작업 트리에서 현재 인덱스와 다른 채팅 변경을 보존하고 요청된 변경만 부분 스테이징한다. 검증 시 실제 소스를 반영한 서버인지, 화면 폭과 실제 플랫폼이 같은지 확인하며 자동 입력 실패를 곧바로 컴포넌트 결함으로 분류하지 않는다.

작업 트리 출처는 AGENTS.md, `.codex/skills/component-reusability/SKILL.md`와 wrapper-consolidation·single-parent-consolidation·page-ownership·content-sections·form-fields 참조 문서다. 기존 폼 지침의 기본값 전용 의미별 preset 권고와 페이지 지침의 삭제된 ConfirmDialog 예시를 현재 정책으로 교정했다. 앱·스토리 소스와 실행 설정은 이번 정책 작업에서 변경하지 않았다. quick_validate.py, 정책·스킬 문서의 내부 링크/해당 앵커 21개와 수정 문서 포맷 검사가 통과했다. 앱 빌드는 정책 변경의 검증으로 반복하지 않았다. 기존 생성·출처·신뢰 메타데이터는 보존한다.

## MyPageFrame 중앙 정렬 레이아웃 (2026-10-28)

MyPageFrame에 layout='sidebar' | 'centered'를 추가하고 breadcrumbs를 선택 속성(기본 빈 배열)으로 바꿨다. 기본 sidebar는 기존 마이페이지 하위 화면의 내비게이션·본문·breadcrumb 배치를 유지한다. centered는 홈에서 사용하던 main의 border-box·100vw·maxW 640px·가운데 정렬·좌우 16px·하단 64px과 breadcrumb 영역의 높이 56px·상단 24px을 그대로 소유한다. 기본 Home·마이페이지 경로는 프레임이 한 번 생성하며 마지막 항목의 링크 생략·aria-current는 기존 Breadcrumb이 처리한다.

src/app/mypage/page.tsx의 RouteContent는 MyPageFrame activePath='/mypage' layout='centered'를 사용한다. 기존 본문 Stack의 pt=6·gap=10, 프로필·주문 목록·메뉴·로그아웃 버튼과 모달 상태는 페이지에 유지하고 main과 breadcrumb 중복만 제거했다. 하위 페이지는 layout을 새로 지정하지 않아도 기존 sidebar 구성을 사용한다. 추가 DOM wrapper나 client 경계는 없다. 작업 트리 출처: src/app/mypage/_components/MyPageFrame.tsx, src/app/mypage/page.tsx 및 기존 MyPage 메인·하위 화면 스토리.

검증(Codex, 2026-10-28): 전체 작업 트리 타입 검사·변경 두 파일 ESLint·Panda 생성과 기존 스테이지+이번 소스 두 파일을 적용한 격리 복사본의 Next 기본 Turbopack·Storybook production build를 통과했다. 반복 ESLint/Prettier에서 소스 바이트 변경이 없었다. 다른 작업의 산출물은 덮어쓰지 않았으며 격리 Next 설정의 root는 외부 의존성 junction 해석만을 위해 지정했다.

Ego 브라우저에서 변경 전후 홈 WEB 1600px·Mobile 375px, 회원등급·회원정보 Mobile 375px 총 4개 스토리의 main·직계 자식·breadcrumb 여백과 배치·링크·현재 항목·sidebar 표시가 일치했다. 홈은 breadcrumb가 한 번만 나오고 Home만 링크이며 마이페이지가 현재 항목이다. 실제 production 앱에서 홈 로그아웃 팝업의 열기·취소·Escape 닫기와 PC 회원등급의 grid/sidebar·Home/마이페이지 링크·현재 회원등급을 확인했다. 로그아웃 확인 후의 계정 상태 변경 로직은 수정하지 않았으며 별도 실행하지 않았다.

## 공통 래퍼 4개를 부모 옵션으로 통합 (2026-10-28)

PageActionButton·AccountFormLayout·Terms·PreferenceField의 운영·스토리 사용처를 기반 컴포넌트로 전환하고 네 구현 파일을 삭제했다. 별도 호환 래퍼나 새 운영 컴포넌트 파일은 만들지 않았다. 작업 트리 출처는 CustomerCenterLayout·AccountPageLayout·Checkbox·Radio와 해당 소비처·스토리이며, 기존 생성·신뢰 메타데이터와 과거 래퍼 도입 기록은 보존한다. 아래 과거의 네 래퍼 유지·사용 설명은 당시 이력이다.

- CustomerCenterLayout.footerAction은 link/loadMore/button 판별 옵션으로 레이블·href/콜백·카운터·크기·폭·간격을 받는다. 기존 footer와 타입으로 동시 사용을 금지한다. 버튼 분기는 같은 파일의 로컬 함수가 담당하며 기본 secondary/short, 500/180/160px 폭·모바일 폭·상단 간격을 유지한다. 문의 화면의 기존 모바일 하단 64px 여백은 동일 버튼 컨테이너의 pb로 이전했다. 중첩 스타일은 호출부 css.raw로 추출한다.
- AccountPageLayout은 선택적 title·description·actions·actionsSpacing을 받는다. title이 없으면 기존 본문을 직접 렌더링하고, 있으면 ContentSection 기본 헤더 API로 h1·PC28px/MO22px·설명·본문 gap을 보존한다. 액션 Grid의 24/32px 간격·폼 연결과 outsideContent 위치는 유지한다.
- 단일 Checkbox의 consent variant가 Terms의 16px 컨트롤·대화형 레이블·링크/버튼 클릭 제외·오류 표시를 담당한다. invalid/error/containerClassName을 추가하고 caller/필드/오류의 접근성 연결을 유지한다. Terms.children은 label, 외부 className은 containerClassName으로 옮겼다. default/filter 및 그룹 사용은 유지한다.
- Radio의 선택적 label/multilineLabel은 기존 좌측 레이블·우측 24px 간격 선택지와 줄바꿈을 제공한다. label이 없으면 기존 DOM을 유지한다. ariaLabel·name·제네릭 값·콜백·키보드 동작과 화면별 yes/no·한국어 값은 바꾸지 않았다.

래퍼 전용 스토리는 Atoms/Checkbox/Consent와 Layouts/CustomerCenterLayout/FooterAction으로 옮기고 기존 상태와 동의 상호작용 검사를 유지했다. Radio의 레이블·키보드 스토리를 추가했다. [필드·폼 검증](../development/verification.md#부모-옵션-통합-검증-2026-10-28)에 실제 결과를 기록했다.

## 스토리 전용·미사용 공통 컴포넌트 제거 (2026-10-28)

사용자 승인에 따라 StatePanel·ContactCard·PageSection 구현 3개와 StatePanel·ContactCard 전용 스토리 2개를 삭제했다. src·테스트·스크립트·Storybook 설정의 이름·경로 참조를 확인했으며 StatePanel과 ContactCard는 각 전용 스토리 외 운영 소비처가 없었고 PageSection은 스토리 소비처도 없었다. 실제 고객센터의 SupportContactCard, 기반 EmptyState·StatusMessage·DescriptionList·ContentHeader·SectionHeader는 삭제 대상이 아니다. Storybook 자동 탐색 설정은 그대로 유지한다.

작업 트리 출처는 삭제한 세 molecule 및 두 전용 스토리 경로다. 기존 working_tree_sources와 과거 조사표는 당시 출처로 보존하며, 위 세 컴포넌트의 유지·후보 판단은 이번 삭제 결정으로 대체한다. 초기 구현은 `6f76f7334c7eb4ae0279d4340226998aeb4aebf6`에서 확인할 수 있다.

검증(Codex, 2026-10-28): 삭제 경로와 컴포넌트·타입 이름의 코드 잔여 참조가 없고 Panda 생성·문서 포맷·diff 공백 검사를 통과했다. 실행 당시 전체 작업 트리의 타입·린트·Storybook 검사는 동시 작업 중인 support/inquiries 페이지 구문 및 다른 파일의 import 정렬 오류로 실패했으며 해당 소스를 수정하지 않았다. 기존 스테이지의 소스에 이 삭제 5개만 적용한 저장소 외부 복사본에서 타입 검사·Storybook production build를 통과했다. 빌드 인덱스 774개에서 삭제한 스토리가 없고 기존 ModalDialog 스토리는 유지되는 것을 확인했다. 격리 빌드에 필요한 생성 Panda CSS를 복사한 후 최종 빌드를 수행했다. 운영 사용처가 없어 별도의 UI 동작 변경·브라우저 흐름 검증은 하지 않았다. 기존 스테이지는 수정하지 않았으며 이번 삭제·문서 갱신은 작업 트리에 남겼다. 빈 디렉터리 삭제 명령은 자동 승인 검토에서 정책상 차단돼 실행하지 않았다.

## ModalDialog 액션 옵션 통합 (2026-10-28)

`ConfirmDialog`·`SingleActionDialog`의 버튼 구성을 `ModalDialog.actions`로 통합하고 두 구현 파일을 제거했다. 운영 소비처는 `ModalDialog`를 직접 import한다. `actions.kind: 'single'`은 label·onConfirm·buttonProps를, `'confirm'`은 onConfirm·confirmLabel·confirmDisabled·cancelLabel·onCancel·direction·fullWidth를 받는다. `actions`를 생략하면 기존 제목·본문 모달 또는 커스텀 footer를 사용하며, actions와 footer는 타입으로 동시 사용을 금지한다. 확인 콜백은 single에서는 선택이며 confirm에서는 필수다.

단일 버튼은 기존 short/fullWidth 기본값과 명시적 false, disabled·density·className·type·form·tall 설정을 보존한다. 취소·확인 구성은 기본 취소 시 onOpenChange(false), 사용자 onCancel 우선, 확인 비활성화와 horizontal/vertical·fullWidth 배치를 유지한다. vertical은 fullWidth=false여도 기존처럼 전체 폭 Stack을 사용한다. ConfirmDialog의 기본 sm은 각 소비처에서 명시하고 ModalDialog 자체 기본 md는 유지한다. 공통 헤더·포털·포커스·Escape·스크롤·고정 footer·fade·모바일 표시 방식은 바꾸지 않았다.

기존 모달 스토리 두 파일을 ModalDialog 폴더로 옮겨 실제 ModalDialog API를 검증하도록 전환했다. 기존 Storybook 제목·export·중요 상태와 상호작용 검사는 유지했다. 이전 절의 두 래퍼 API 설명과 작업 트리 출처는 당시 이력이며 현재 계약은 이 절을 따른다. 이번 작업 트리 출처는 ModalDialog 구현, 해당 스토리와 직접 사용으로 전환한 src/app 및 도메인 UI이며, 삭제 전 구현은 `6f76f7334c7eb4ae0279d4340226998aeb4aebf6`의 두 래퍼다.

검증(Codex, 2026-10-28): 타입 검사·변경 파일 ESLint·Panda 생성·저장소 외부 출력 경로의 Storybook production build와 기존 Node 테스트 72개를 통과했다. 임시 타입 fixture로 footer/actions 배타성, confirm 콜백 필수, single의 form 연결과 잘못된 취소 옵션 거부를 확인했다. 변경 파일의 ESLint/Prettier 두 번째 수정에서 바이트 변경이 없었고 삭제 경로의 src 참조도 남지 않았다.

Ego 브라우저에서 PC 1440px·모바일 375px의 기본/compact/vertical/단일/content-width 조합 총 7상태를 이전 정적 빌드와 비교해 모달·footer·버튼의 크기·간격·배치 일치를 확인했다. 전환한 스토리 18개와 기존 play가 모두 통과했다. 취소와 Escape, 포커스 복귀, 확인 콜백·disabled, 사용자 onCancel 우선, 단일 확인의 자동 닫힘 없음, 연결된 form의 클릭·Enter 제출(PC/MO)을 검증했다. actions 없는 모달의 Escape 닫기와 커스텀 footer·본문 스크롤·fade도 직접 확인했다.

처음에는 상호작용 스토리 4개가 비동기 닫힘 완료 전에 포커스·DOM을 검사해 실패했고 이전 빌드에서도 동일하게 재현됐다. 해당 두 스토리 파일에 waitFor를 추가해 기존 단언을 유지하면서 닫힘·포커스 복귀 완료를 기다리도록 수정했으며, 위의 18개 통과 기록은 이 보완 후 결과다. 기본 ModalDialog의 다른 스토리 전체를 전수 play 검사한 것으로 해석하지 않는다.

Next 기본 Turbopack production build도 저장소 외부의 소스 복사본에서 통과했다. 다른 작업의 .next를 변경하지 않기 위해 의존성 junction을 사용했고, 임시 복사본의 turbopack.root를 복사본·의존성의 공통 상위 경로로 지정했다. 초기 격리 경로 설정에서는 junction 범위 오류가 났으며 이를 조정한 뒤 빌드·타입 검사·페이지 생성을 완료했다. 별도로 시도한 webpack 빌드는 이번에 수정하지 않은 products·running/run-club·mypage/event-entries 라우트의 추가 props 타입 검사에서 실패했으므로 webpack 통과를 주장하지 않는다. 문서 frontmatter 파싱·포맷과 diff 공백 검사, 이번 소스 범위의 OKF 매핑도 확인했다.

현재 얇은 제목·필드 래퍼 제거와 검증은 [직접 사용 전환](#얇은-래퍼-직접-사용-전환-2026-10-28)에 기록한다. 과거의 해당 래퍼 도입·유지 설명은 당시 이력이다.

## 주문 목록 구성요소 주석 (2026-10-28)

`OrdersListContent`에서 `OrderStatusTracker`는 주문 상태별 건수를 요약하고, `OrdersFilters`는 기간·상태 필터를 제공한다. 두 역할을 각 JSX 사용 위치의 한글·영문 주석으로 설명했다. 출처는 `working_tree_sources`에 기록된 `OrdersListContent.tsx`이며 동작 변경이나 브라우저 검증은 없다.

## 회원정보 마케팅 수신 항목 분리 (2026-10-28)

회원정보의 마케팅 수신 동의를 이메일, 문자수신(LMS, SMS), 카카오톡 알림톡 수신 세 항목으로 표시한다. 조회 화면과 편집 화면의 라벨·선호 상태를 맞추고 MyPageProfile의 저장·취소 흐름에 새 상태 키를 연결했다. 기존 모바일 쿠폰북 수신 값은 문자 수신 값으로, 기존 통합 메시지 수신 값은 카카오톡 알림톡 값으로 이어지도록 이름을 정리했다. 출처는 사용자 제공 화면 캡처와 위 `working_tree_sources`의 마이페이지 프로필 파일이다. 브라우저 시각 검증은 수행하지 않았다.

## 주문 목록 빈 상태 문구 스타일 (2026-10-28)

주문 목록의 빈 상태 제목은 Figma에 맞춰 14px body 크기와 subtle 색상으로 표시한다. 공통 `EmptyState`의 기본 제목 스타일은 유지하고 주문 목록 컨테이너에서만 `.empty-state__title`을 덮어쓴다. 출처는 `OrdersListContent.tsx`와 사용자 제공 주문 빈 상태 캡처다. 브라우저 시각 검증은 하지 않았다.

## 결제 동의 체크박스와 여러 줄 라벨 정렬 (2026-10-28)

CheckoutAgreement의 두 동의 항목에서 Checkbox의 control과 라벨이 위쪽 기준으로 정렬되도록 사용처 className에 `alignItems: flex-start`를 지정한다. 공통 Checkbox의 기본 가운데 정렬과 다른 소비처는 변경하지 않는다. 출처는 CheckoutAgreement와 사용자 제공 결제 동의 화면 캡처다. 브라우저 시각 검증은 수행하지 않았다.

## 주문·배송 조회 Figma 갱신과 분류 (2026-10-28)

Figma 모바일 화면 여섯 개(주문 목록·빈 상태·주문 상세·취소 상세·반품 상세·배송조회)를 반영했다. 페이지 제목은 모바일 heading7(16px)으로 조정한다. 주문 현황은 전체, 결제완료, 상품준비중, 배송준비/배송중, 배송완료/구매확정의 5개로 묶고, 모바일 대시보드는 98px 높이로 표시한다. 기간 탭은 1개월·3개월·6개월·1년·직접설정 순서이며 아래 날짜 범위와 조회 액션을 상시 표시한다. 날짜 범위를 직접 바꾸면 직접설정 탭으로 전환하고 조회를 눌렀을 때 필터를 적용한다. 기간 탭 높이는 모바일 28px이다. 상품 썸네일은 PC 기존 크기를 유지하고 모바일에서 96×96px로 맞춘다.

주문 상세에서는 받는 사람·결제 정보 뒤에 취소/반품 내역을 배치한다. 취소·반품 상세는 주문 식별 정보를 한 줄로 표시하고 상태를 기존 Badge로 표현한다. 배송조회는 모바일에서 Figma에 맞춘 하단 시트, 연결형 StepIndicator, 기본 정보, 4열 상품 추적표와 하단 닫기 액션을 사용하며 PC는 기존 SingleActionDialog를 유지한다. Storybook은 `PAGES/주문/1. 주문 배송 조회` 아래 WEB과 Mobile로 분리했다. 최신 취소/반품 내역 Storybook은 `PAGES/주문/2. 취소 반품 내역`으로 별도 연결했다.

앱 라우트는 기존 `/mypage/orders`·`/mypage/returns` 그대로다. 이 변경은 Storybook 화면 분류를 옮긴 것이며 App Router와 마이페이지 실제 이동 메뉴는 변경하지 않았다. 신규 공통 컴포넌트는 만들지 않고 기존 OrderStatusTracker의 compact 표시, StepIndicator, Badge, OrderInformationSection, DataTable을 재사용했다. Figma 출처는 아래의 여섯 노드이며 작업 트리 출처는 `working_tree_sources`의 주문 feature·스토리 파일이다. 브라우저/Storybook 시각 검증은 아직 수행하지 않았다.

## 주문 조회·취소/환불 신청·내역 Figma 적용 (2026-11-02)

`/mypage/orders`는 주문/배송조회, `/mypage/returns`는 취소/반품내역으로 제목을 구분한다. 주문 조회는 기존 5단계 현황과 기간/날짜 필터를 유지한다. 취소/반품내역은 PC에서 상품정보·주문일자·수량·금액·처리상태 표로, 모바일에서 주문일자/번호와 상품·금액·처리 상태를 담은 목록으로 표시하며 내역이 없을 때 “취소나 환불한 상품이 없습니다.”를 보여준다. 취소/반품 기간 탭은 PC 시안의 역순과 37px 높이를 적용하고, 기본 주문 목록의 모바일 28px 탭은 유지한다. 날짜 입력은 PC 36px, 모바일 28px이다.

취소/환불 신청은 기존 폼·초안·견적·submit 연결을 유지하면서 PC에서 568px `ModalDialog`, 모바일에서 `BottomSheet`로 표시한다. 취소만 수량 조절을 제공하고 반품은 선택 상품 전체 수량을 선택한다. 신청 상품 이미지는 PC 96px, 모바일 64px이다. 기존 Context의 주문 데이터·요청 계약과 배송조회 다이얼로그는 유지하며 새 API나 계산 정책은 추가하지 않았다. 공유 본문에서는 한 번만 쓰이던 `OrdersLayout`을 `OrdersContent`에 합쳐 `MyPageFrame`·콘텐츠 영역·상태 본문 순서를 바로 확인할 수 있게 했다. 주문·반품 라우트와 미리보기는 같은 조립 구조를 계속 사용한다.

Storybook에는 주문/배송조회 WEB·Mobile 항목과 PC의 빈 목록·상세·취소/반품 상세·신청 상태를 추가하고, 취소/반품내역을 독립된 주문 분류 아래 WEB·Mobile 및 빈 목록으로 연결했다. 화면 인덱스에서 두 경로의 스토리 링크를 연결했으며 실제 App Router URL은 그대로다. 새 API나 업무 로직은 추가하지 않았다.

모바일 주문 목록 Figma `2059:162544`에는 같은 주문 안에서 서로 다른 상품 상태가 표시된다. 표시 모델의 선택적 `OrderLine.displayStatus`·`displayExpectedDate`로 각 상품의 상태와 도착 예정일을 구분하고, 모바일 카드에 상태별 고정 버튼을 표시한다. 이 버튼은 서비스 요청을 수행하지 않는다.

주문 카드 헤더는 모바일에서 주문일자 아래 주문번호를 4px 간격으로 놓고 상세보기 버튼을 오른쪽에 둔다. PC는 날짜와 주문번호를 가로로 표시한다.

출처: [주문/배송조회 PC·모바일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2059-162098), [취소·환불 신청](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2203-76650), [취소/반품내역 PC·모바일·빈 상태](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2134-82959). 변경 출처는 `src/app/mypage/orders/_components/OrdersPage.tsx`, 주문 Storybook 파일과 `src/app/screen-index/screenConnections.ts` 작업 트리다. Prettier·Panda 생성·OKF 검사는 통과했다. 전체 TypeScript 검사는 기존 `.next` 생성 라우트 오류로 실패했고 변경 파일 오류는 남지 않았다. ESLint는 환경에 `eslint-plugin-perfectionist`가 없어 시작되지 않았다. 개발 서버는 감시 파일 한도(EMFILE) 및 포트 바인딩 권한(EPERM)으로 시작하지 못해 PC·모바일 브라우저 시각 확인은 수행하지 않았다.

## 장바구니 컬러 선택 밑줄 두께 (2026-10-27)

`ProductOptionList`의 `cart` 배치에서 선택된 썸네일 밑줄을 4px 높이의 `::after` 표시로 구현하고 `border-radius: 50px`을 적용했다. 미선택 항목에도 투명 표시를 유지해 선택 시 항목 높이가 달라지지 않게 한다. 다른 배치의 선택·hover 스타일은 그대로 둔다. 변경 후 Panda 생성과 해당 파일 ESLint를 통과했으며 브라우저 시각 검증은 하지 않았다.

## 장바구니 발볼 옵션 글자 크기 (2026-10-27)

장바구니 옵션의 Regular/Wide/X-Wide 선택 라벨을 표준 `body4`(14px)로 표시한다. 변경은 발볼 라디오 그룹의 글자 크기에 한정되며 배치·선택 표현은 그대로 둔다. 브라우저 시각 검증은 하지 않았다.

## 장바구니 옵션 선택 영역 간격과 크기 (2026-10-27)

장바구니 옵션 콘텐츠의 바깥·섹션 간격을 조정하고 선택 영역 사이에 40px 간격을 둔다. 발볼 섹션 제목은 `body4` medium, 사이즈는 40px 높이·8px 간격·`body4` 크기로 표시한다. 선택 가능한 사이즈와 품절 상태 표현은 유지하며 브라우저 시각 검증은 하지 않았다.

## 상품 상세 옵션 누적 선택 (2026-10-27)

첨부된 기획 캡처의 누적 옵션 영역을 기준으로 `ProductDetailPage`가 선택 목록을 소유한다. 구매 가능한 사이즈를 선택할 때 현재 컬러·발볼·사이즈 조합을 추가하고 같은 조합을 다시 선택하면 수량을 합산한다. 사이즈 선택값은 추가 후 비워 같은 사이즈를 재선택할 수 있다. 컬러·발볼을 바꾸어도 이미 추가한 항목은 유지한다. 품절·미제공 사이즈는 기존 선택 UI와 이벤트 핸들러에서 거부한다.

`ProductSelectedOptions`는 목록 데이터와 단가·수량/삭제 콜백을 받아 동일한 행을 반복하고, 기존 NumberStepper(최소 1)·IconButton·Typography·AmountRow를 조합한다. 행별 금액과 전체 합계는 수량에서 계산한다. 개별 수량과 삭제 버튼에는 옵션 조합을 포함한 접근성 이름을 붙이고 합계 변경은 polite live 영역으로 알린다. 목록이 비면 영역을 숨기고 구매 액션의 기존 사이즈 필수 오류를 사용한다. 전용 디자인은 제공되지 않아 기존 컴포넌트와 구분선을 조합했으며 픽셀 일치 구현을 의미하지 않는다.

Panel/Content의 `selectedOptions` 슬롯으로 사이즈와 구매 버튼 사이에 배치하며 모바일 고정 구매 버튼도 동일한 선택 목록을 제출한다. 장바구니에는 모든 행의 실제 수량을 전달하고 구매하기는 기존 방식대로 장바구니 반영 후 checkout으로 이동한다. 실제 주문 API를 새로 연결한 것은 아니다.

스토리는 `PAGES/상품/1. 상품상세/WEB`·`Mobile`의 `옵션 누적 선택`, `FEATURES/상품/선택 옵션 목록`의 두 옵션 초기 화면·모바일 화면·수량/전체 삭제 검증을 제공한다. 상세 play는 두 사이즈 누적·중복 합산·수량 증가를, 목록 play는 최소 1·금액 갱신·행 삭제·전체 삭제를 검사한다. 출처는 위 작업 트리의 product 구현과 스토리이며 사용자 첨부 기획 이미지의 175,000원 두 옵션은 독립 스토리 예시로만 사용한다.

2026-10-27 Codex가 타입 검사·변경 TSX ESLint·Panda 생성·Next.js/Storybook 프로덕션 빌드·diff 공백 검사를 통과했다. 정적 Storybook 브라우저에서 PC·375px 모바일 상세 play의 두 옵션·수량 3/1·960,000원 합계, 목록 play의 수량 변경·삭제 후 빈 상태, 초기 두 행의 PC/모바일 표시와 모바일 가로 넘침 부재를 확인했다. 모바일 장바구니 버튼 클릭 후 헤더 수량이 12에서 16으로 증가해 선택한 4개 수량 전달도 확인했다. 개발 Storybook은 React useContext 오류가 있어 정적 빌드로 검증했다. 실제 결제·서버 재고 검증은 수행하지 않았다.

## 회원정보 설계서 알럿 6종 연결 (2026-10-26)

ProfileEditDialogs는 회원정보 수정 취소/저장 확인을 ConfirmDialog로, 수정 완료/휴대폰 미인증 안내를 SingleActionDialog로 표시한다. MyPageProfile이 notice와 저장/취소 처리를 소유한다. 취소·저장 확인의 취소/X/Escape는 편집 초안을 유지한다. 수정 취소 확인을 수락해야 주소·이메일·전화번호·수신 동의 초안을 마지막 저장값으로 되돌리고 조회 화면으로 전환한다. 비밀번호 변경은 독립 흐름이므로 이 취소로 되돌리지 않는다.

저장 시 기존 필수값/형식 검사를 유지하며 변경한 휴대폰이 미인증이면 본인인증 안내를 띄운다. 정상 입력은 저장 확인을 거쳐 값을 저장하고 수정 완료 알럿을 표시한다. 완료 확인 또는 닫기 이후에 조회 화면으로 전환한다. 기존 비밀번호 확인·완료 및 회원탈퇴 확인은 유지한다.

ProfilePhoneVerification은 6자리 코드 불일치를 SingleActionDialog로 표시하고 확인/닫기 시 코드를 지우고 유효시간 내 입력 포커스를 복원한다. 6자리 미입력은 기존 필드 오류를 유지한다. deadline에 연결한 timeout으로 시간이 만료되면 시간 초과 알럿을 한 번 표시하고, 확인/닫기 시 코드를 비워 재요청할 수 있게 한다. 번호 변경·인증 성공·화면 종료 시 deadline 변경/cleanup으로 예약된 알럿을 해제한다. 알럿은 기능 내부 상태이며 새 공개 모달 컴포넌트나 공통 API 확장은 없다. 실제 SMS·회원정보 API는 미연결 데모다.

출처는 사용자 첨부 회원정보 화면설계서와 위 작업 트리의 ProfileEditDialogs.tsx, MyPageProfile.tsx, ProfilePhoneVerification.tsx 및 Mobile Storybook이다. 이전 절의 즉시 저장·취소 및 인증 불일치/만료를 인라인으로만 처리한 설명은 이 절로 대체된다. 타입·변경 ESLint·Panda 생성 포함 프로덕션 빌드·Storybook 빌드를 통과했다.

브라우저에서 취소 확인/취소 및 전화번호 초안 복원, 미인증 저장 안내, 인증번호 불일치 확인 후 코드 초기화, 저장 확인의 취소/확인과 수정 완료 확인 후 조회 전환을 확인했다. 테스트 탭의 timeout/시계를 가속하여 자동 시간 초과 알럿, 확인 후 코드 비움·입력 비활성, 재요청 후 재인증 성공도 확인했다. 실제 3분 대기·SMS/API 검증과 픽셀 비교는 수행하지 않았다.

## 결혼유무 항목 제거 (2026-10-26)

사용자의 시스템 기획 변경에 따라 마이페이지 회원정보 조회·편집의 결혼유무 표시/라디오를 제거했다. 유일한 부가정보 항목이었으므로 빈 제목·구분선·간격 그룹도 제거하고 마케팅 수신 동의 다음에 저장/취소 액션을 표시한다. MyPageProfile의 상태와 관련 prop/callback, MaritalStatus 타입을 함께 삭제했다. 회원가입은 이미 해당 항목이 제거된 상태이며 src 전체 검색에서 결혼유무·maritalStatus·MaritalStatus·marital-status의 운영 구현 참조가 남지 않는 것을 확인했다(비노출을 확인하는 스토리 assertion은 제외). 아래 과거 Figma/병합 기록의 결혼유무 설명은 당시 상태에 대한 이력이며 현재 구현은 이 절을 따른다. 주소·이메일 편집과 휴대폰 인증·비밀번호 팝업은 유지한다.

브라우저에서 편집·조회 화면 모두 결혼유무·부가정보 제목·라디오가 없는 것을 확인했다. 타입 검사·마이페이지 및 변경 공통 컴포넌트/스토리 ESLint·Panda 생성 포함 프로덕션 빌드·Storybook 빌드를 통과했다.

## 비밀번호 길이 안내 문구 (2026-11-26)

`src/lib/passwordValidation.ts`의 안내 문자열은 10~20자이며, 검증 정규식의 허용 범위는 10~12자다. Codex가 2026-11-26에 `node --test tests/account-recovery.test.mjs`에서 기존 10~12자 검증 사례를 포함한 4개 테스트 통과를 확인했다.

## 회원가입 마케팅 수신 동의 배치 (2026-11-26)

회원 정보 폼의 이메일 주소 아래에 마케팅 정보 수신 동의 섹션을 PC·모바일 모두 40px 간격으로 배치한다. 이메일·문자 라디오 값은 기존 `preferences`와 `onPreferenceChange`로 관리한다. 수신내역 모달과 고정 오류 화면은 통합 폼을 사용한다. 출처는 사용자 브라우저 주석과 `RegistrationContent.tsx`, `RegistrationStatePreview.tsx`, `registration.types.ts` 작업 트리다. [경로와 검증](routing.md#회원가입-마케팅-수신-동의-통합-2026-11-26).

## 회원가입 이메일 입력 계약 (2026-11-26)

회원가입 `RegistrationContent`는 기존 boxed 텍스트 필드에 `type="email"`과 `autoComplete="email"`을 적용한다. `RegistrationInformation.email`은 전체 주소를 담고 `fieldErrors.email`은 해당 입력의 오류를 표시한다. 회원가입의 분리 도메인 값·선택 상태와 이전 컴포넌트 선언을 제거했다. 실제 가입 요청은 통합 소유자의 연결 범위다.

마이페이지 회원정보 편집은 `EmailAddressFields`로 로컬 부분과 도메인을 입력한다. Codex는 `/mypage/profile/preview-edit`에서 도메인 선택이 표시되는 것을 확인했다. 출처는 회원가입 정보 입력 구현과 `app-signup-information-page.d.ts`의 작업 트리, 사용자 브라우저 주석이다.

## 회원정보 주소·이메일 편집 재사용 (2026-10-26)

첨부 모바일 시안에 맞춰 ProfileEditForm의 휴대폰 인증 뒤에 기존 AddressFields(boxed)와 EmailAddressFields를 조합했다. 주소 찾기와 비활성 우편번호/기본주소, 필수 상세주소, 이메일 아이디/도메인 입력과 직접입력·naver.com·gmail.com·daum.net 선택을 제공한다. 도메인 목록 선택 시 자동 입력·비활성화하고 직접입력 선택 시 비운 도메인을 편집한다. 기존 공용 컴포넌트 API를 확장하거나 새 입력 컴포넌트를 추가하지 않았다.

MyPageProfile은 주소/이메일 초안과 저장값, 주소 팝업 열림 상태를 소유한다. 이메일은 기존 shared/lib/emailValidation을 재사용해 아이디·도메인을 각각 검사하고 저장 시 전체 이메일로 합친다. 우편번호 5자리와 기본/상세주소 필수값도 저장 전에 검사한다. 저장 후 조회 화면에 변경 주소·이메일을 표시하고 취소하면 해당 초안을 마지막 저장값으로 되돌린다. 비밀번호 팝업과 휴대폰 인증 영역은 유지한다. AddressFields의 AddressSearchModal은 실제 주소 검색 API 연결 전의 수동 미리보기 입력이며 입력 변경은 부모 초안에 즉시 반영되는 기존 동작을 유지한다.

출처는 작업 트리의 MyPageProfile.tsx, ProfileEditForm.tsx, mypage-profile.types.ts, MyPage.Profile.Mobile.stories.tsx와 기존 AddressFields/AddressSearchModal/EmailAddressFields, 사용자 첨부 모바일 시안이다. 타입 검사·변경 ESLint·Panda 생성 포함 프로덕션 빌드·Storybook 빌드를 통과했다. 브라우저에서 목록 도메인의 자동 입력/비활성화, 직접입력 전환, 도메인·상세주소 오류, 주소 모달 적용, 저장 후 주소·이메일 조회, 취소 후 재진입 시 저장값 복원과 기존 비밀번호 팝업 진입을 확인했다. 실제 주소 검색 서비스·계정 API 검증과 픽셀 비교는 수행하지 않았다.

## 회원정보 휴대폰 인증 영역 (2026-10-26)

사용자가 공유한 모바일 휴대폰 번호 → 전체 너비 검정 인증번호 요청 버튼 시안을 반영했다. ProfileEditForm은 기능 내부 ProfilePhoneVerification을 조합하며 PhoneNumberField, VerificationCodeField, VerificationCountdown, Button, StatusMessage와 useVerificationCountdown을 재사용한다. 별도 공개 컴포넌트나 인증 라이브러리는 추가하지 않았다. 기존 비밀번호 설정 팝업은 유지한다.

ProfilePhoneVerification은 인증번호·오류·3분 제한시간을 소유하고 MyPageProfile은 입력 번호·인증 여부·마지막 저장 번호를 소유한다. 요청 시 기존 휴대폰 형식 검증을 사용하며 숫자 11자리까지 정규화한다. 인증 요청 후 6자리 입력·남은 시간·확인 버튼을 표시하고 제한시간 동안 재요청을 막는다. 만료 시 확인을 막고 재요청할 수 있으며, 확인 시 Date.now와 deadline도 비교한다. 번호를 바꾸면 입력 코드·오류·타이머·인증 여부를 초기화한다. 변경된 번호는 인증 완료 후에만 회원정보를 저장할 수 있다. 기존 번호를 그대로 두는 편집에는 새 인증을 요구하지 않는다.

실제 SMS와 계정 API는 연결되지 않은 로컬 데모이며 인증번호 900668 및 실제 미발송 안내를 요청 후 표시한다. 첨부 시안에 없는 요청 후 표현은 기존 인증 UI로 구성했다. 출처는 위 작업 트리 소스와 사용자 첨부 시안(2026-10-26)이다. 타입·변경 ESLint·Panda 생성 포함 프로덕션 빌드 통과. 브라우저에서 번호 형식 오류, 미인증 저장 차단, 타이머/재요청 비활성화, 빈/틀린 코드, 인증 성공, 번호 변경 초기화, 비밀번호 팝업 완료와 인증된 번호 저장을 확인했다. 실제 SMS 전송 및 3분 경과 후 만료/재요청 실시간 검증은 수행하지 않았다.

## 비밀번호 팝업 공통 모달·필드 안내 재사용 (2026-10-26)

ProfilePasswordDialog는 SingleActionDialog를 사용한다. confirmButtonProps의 type/form으로 입력 단계의 외부 footer 버튼을 네이티브 form 제출에 연결하고, 확인·완료 단계는 onConfirm을 사용한다. onConfirm은 폼 제출용 소비처에서 생략할 수 있다. 버튼 크기는 tall로 명시하고 기존 소비처의 기본 short/fullWidth와 닫기·포커스·footer 책임은 유지한다. 새로운 공개 컴포넌트는 만들지 않았다.

PasswordField의 hint로 비밀번호 안내를 옮기고 FormField.hintProps에 variant/className 전달을 추가했다. FormFieldHint의 기본 body5는 유지하며 이 팝업만 body4와 pt=2를 지정한다. boxed 필드의 8px gap과 안내의 8px padding을 합쳐 기존 16px 간격을 유지하고 다음 필드와의 16px Stack gap도 유지한다. 입력 aria-describedby는 hint id와 오류가 있을 때 error id를 포함한다. 필수값·불일치 메시지, 원문 초기화, 팝업 단계와 상위 폼으로의 submit 전파 방지는 기능에 남는다.

출처는 위 working_tree_sources의 공통 컴포넌트·팝업·스토리다. 타입 검사·변경 파일 ESLint·Panda 생성·Next.js 프로덕션 빌드·Storybook 빌드를 통과했다. 브라우저에서 PC/모바일 공통 모달의 footer 클릭 및 Enter가 각각 한 번 제출되는 것을 확인했고, hint/error 접근성 연결과 팝업의 검증 → Enter 제출 → 확인 → 완료 표시를 확인했다. 모바일 팝업 안내 글자는 14px, 앞뒤 텍스트 간격은 각 16px이었다(0.3px 허용). 전체 화면 픽셀 비교나 서버 API 검증은 수행하지 않았다. Storybook 빌드의 의존성 use client 지시문·번들 경고는 남아 있다.

## 회원정보 비밀번호 설정 흐름 선반영 (2026-10-26)

회원정보 팝업의 비밀번호 필수값·형식 검증 실패 문구는 “올바른 비밀번호를 입력해주세요.”로 표시한다. 공통 검증 규칙과 다른 화면의 오류 문구는 유지한다.

회원정보 팝업에서 재입력 값이 있고 비밀번호와 다르면 “비밀번호가 일치하지 않습니다. 다시 확인해주세요.”를 표시한다. 비어 있을 때의 필수 입력 오류와 다른 화면의 공통 검증 문구는 유지한다.

비밀번호 입력 아래 상시 안내는 사용자 지정 문구인 “연속적인 숫자나 생일, 전화번호등 추측하기 쉬운 개인정보 및 아이디와 비슷한 전화번호 사용을 피하시기 바랍니다. 비밀번호는 특수기호를 포함한 3가지 이상을 혼합하여 입력하세요.”로 표시한다. 기존 검증 오류 문구와 검증 로직은 유지한다.

사용자가 공유한 변경 화면설계서와 디자인 확정 전 흐름 구현 요청을 근거로, ProfileEditForm의 본문 새 비밀번호 입력을 비밀번호 설정 버튼으로 교체했다. MyPageProfile은 팝업 열림과 변경 완료 표시만 관리한다. ProfilePasswordDialog가 입력·재입력 검증 → 변경 확인 → 완료 안내를 소유하며 기존 ModalDialog, PasswordField, Button, Typography를 재사용한다. 회원정보의 변경사항 저장과 별도로 완료되며 팝업 제출은 상위 폼으로 전파하지 않는다.

닫기·Escape로 나가면 팝업을 제거하여 입력값과 오류를 초기화한다. 변경 확인을 수락할 때 비밀번호 원문을 지우고 완료 표시를 설정하며, 다시 설정하다 취소해도 이미 완료한 표시를 취소하지 않는다. 계정 API가 없는 로컬 데모이며 실제 비밀번호 변경·저장·서버 검증을 구현한 것으로 간주하지 않는다. 디자인은 공통 UI의 현재 스타일을 사용한다. 기존 shared/lib/passwordValidation의 영문·숫자·특수문자 포함 10~12자 규칙을 재사용하며, 첨부 설계서의 10~20자 및 계정 정보·연속 문자 제한은 이번 흐름 선반영에 포함하지 않았다.

출처: 위 working_tree_sources의 마이페이지 소스와 사용자 첨부 화면설계서(2026-10-26). Storybook은 기존 Mobile/Default를 유지하고 비밀번호 설정 흐름 스토리에서 편집 화면의 팝업 진입 상태를 제공한다. 타입 검사·변경 파일 ESLint·Panda 생성 통과. 브라우저에서 필수값·길이/조합·불일치 오류, 닫기/재진입 시 초기화, 변경 확인에서 Escape 취소, 정상 입력 → 확인 → 완료 → 본문 완료 문구 표시를 확인했다. 최종 디자인 대조와 서버 동작 검증은 포함하지 않았다.

## 모바일 장바구니 운영시간 가림 보정 (2026-10-23)

동시에 정리한 장바구니 안내 표현은 CartSupportInfo의 제목/본문 간격 16px·내부 Stack 간격 24px을 사용하고 기존 상단 테두리·패딩과 운영시간 제목의 개별 mt를 제거한다. 연락처 주석과 휴무 안내는 tertiary, 문의 링크는 textLink3를 재사용한다. CartOrderActions의 금액/버튼 간격은 24px에서 20px로 보정했다. 연락처·운영시간 문구와 문의/주문 링크는 유지한다. 변경 TSX 전체의 ESLint·Prettier·타입 검사를 확인했다.

모바일 장바구니의 OrderActionBar는 금액과 버튼을 포함해 약 141.8px인데 OrderPageLayout의 하단 패딩은 120px이었다. 맨 아래로 스크롤해도 운영시간의 점심/휴무 안내 마지막 줄이 주문 영역에 약 22px 가렸다. 상품이 있는 CartContent의 Stack에 모바일 전용 pb=12(48px)를 추가해 기존 페이지 여백과 합쳐 168px을 확보한다. PC·빈 장바구니·고정 주문 영역 자체의 치수는 유지한다.

Codex가 375×812px 스토리 최하단에서 마지막 안내 bottom 644.1px·주문 영역 top 670.2px, 두 영역 사이 약 26.1px을 확인했다. Panda 생성·변경 파일 ESLint/Prettier·타입 검사를 통과했다. 출처는 사용자 브라우저 주석과 작업 트리 CartContent.tsx 및 기존 OrderPageLayout·OrderActionBar다.

## 병합 후 영문 고객센터 스토리 통합 (2026-10-23)

병합으로 다시 등록된 PAGES/SUPPORT/InquiryNew/Web·Mobile의 문의 작성과 필수/전체 입력 오류·첨부 형식/용량/개수 오류를 기존 PAGES/고객센터/3. 1:1문의/WEB·Mobile로 옮겼다. 모바일 문의 작성은 기존 New 스토리와 같은 시나리오이므로 하나만 유지한다. 문의 첨부파일·미리보기 및 오류 항목 이름은 한글로 맞췄다. PAGES/SUPPORT/NoticeDetail/Web은 기존 고객센터/2. 공지사항/WEB의 상세로 통합했다.

SupportPages.scenarios의 render·play·viewport·라우팅 설정을 그대로 전달하며 페이지 구현은 변경하지 않는다. 참조 검색 후 중복 진입점 SupportPages.InquiryNew.Web/Mobile.stories.tsx와 SupportPages.NoticeDetail.Web.stories.tsx를 제거했다. 이전 pages-support-* 스토리 ID는 제거되며 새 ID는 pages-고객센터-3-1-1문의-web/mobile--new 및 오류별 export 이름, 공지 상세는 pages-고객센터-2-공지사항-web--detail이다. 저장소 내 이전 ID를 사용하는 링크는 없었다.

Codex가 개발 서버 index.json에서 영문 SUPPORT 항목 0개·문의 WEB/Mobile 각각 11개를 확인했다. 전체 항목 724→723은 모바일 문의 작성 중복 한 건을 합친 결과다. 브라우저에서 고객센터 사이드바·공지 상세와 이동한 모바일 첨부파일 형식 오류 스토리의 실제 오류 안내를 확인했다. 변경 스토리 ESLint/Prettier·타입 검사·별도 출력 경로 Storybook 빌드를 통과했다. 출처는 사용자 브라우저 주석과 working_tree_sources의 세 스토리 파일 및 기존 SupportPages.scenarios.tsx다.

## 완료된 모바일 검색·필터 변경의 main 선별 반영 (2026-10-27)

사용자가 지정한 작업 브랜치 커밋 `72461a26`·`78e932d6`의 상품 목록·검색 결과·필터 보정만 `main` 기준 `1400350f`에 이식한다. 원본 두 커밋과 이 작업 트리의 아래 명시 소스를 근거로 하며, 작업 브랜치 전체 병합이나 파일 전체의 최신 버전 대체를 사용하지 않는다. 회원정보·주문·장바구니·문의·회원가입 변경과 공통 FilterTabs plain/line 전환은 이 반영에 포함하지 않는다.

- main의 `FilterTabs.categoryNavigation` API를 유지하고 모바일 버튼의 `px: 0`만 명시해 공통 좌우 16px 패딩이 남는 문제를 해결한다. 작업 브랜치의 plain 이름으로 바꾸지 않는다.
- `Button.filterTrigger`는 compact(기본 높이 32.2px/좌우 14px)와 regular(40px/좌우 24px/아이콘 슬롯 20px)를 지원하며 기존 타입 검사·ButtonDocs·비교 스토리를 함께 반영한다. feature의 MobileProductFilterTrigger가 appearance에 따라 공통 크기와 Typography를 선택한다.
- 모바일 `/search`는 AppLayout의 헤더·띠배너·푸터 없이 표시한다. SearchListingLayout은 fixed/inset 0 전체 화면과 고정 상단(닫기·검색 입력·결과/필터), 결과만 내부 스크롤로 구성한다. ContentHeader horizontal/action에 결과 문구 왼쪽·작은 필터 오른쪽을 배치하고 검색어 span만 말줄임한다. 결과 개수·필터 버튼·DOM 전체 검색어는 보존한다. PC의 페이지 프레임은 유지한다.
- 모바일 정렬은 ProductListingFilterPanel에서 선택 태그 아래·성별 위의 CatalogFilterSection/기본 Radio로 표시한다. 페이지가 mobileSort 초안·적용·취소를 계속 소유하며 Layout/Content/시트의 중복 props 전달을 제거한다. PC에는 해당 정렬 섹션을 추가하지 않는다.
- main의 BottomSheetContent는 작업 브랜치와 여백 계약이 다르므로 공통 BottomSheet 파일을 가져오지 않고 MobileProductFilter의 기존 `Box px="4"`를 유지한다. 필터 시트가 검색 cover 위에 열리는 z-index 계약은 기존 공통 컴포넌트로 충족한다.

LongSearchQuery 모바일 스토리는 긴 검색어와 활성 성별 필터를 사용해 말줄임·필터 접근을 재현하며 결과 수는 실제 목업 검색 결과인 0개다. 원본 커밋의 검증은 이 main 이식에 대한 검증으로 간주하지 않고 별도로 확인한다.

검증(Codex, 2026-10-27): main 기준 별도 작업 공간에서 `npm ci --ignore-scripts` 후 Panda 생성·Next.js 프로덕션 빌드(타입 검사 포함)·변경 소스 ESLint·Storybook 빌드를 통과했다. 이 빌드의 실제 Next 앱에서 모바일 검색 main의 fixed/812px 높이·띠배너 없음·본문 scrollTop 120에서도 header top 0을 확인했다. 높은가격순/남성 선택을 적용하면 URL의 sort/gender가 바뀌고 시트가 닫히며, 다시 열 때 적용 값이 유지되고 다른 정렬을 선택 후 취소하면 적용 값으로 복원됐다. 닫기 버튼은 `/products`로 이동한다. 상품 목록의 categoryNavigation 버튼은 좌우 패딩 0·rail gap 20px이다. 빌드한 Storybook의 긴 검색어는 320/375px에서 각각 표시 폭 40/95px(내용 폭 413px)으로 줄고 768px에서는 전체 표시되며 가로 넘침이 없다. 실제 PC 요청에서는 platform-web·static main·정상 검색 결과와 모바일 정렬 섹션 미노출을 확인했다. 이 검증 서버의 데이터는 기존 목업이며 실제 상품 API 호출을 검증한 것은 아니다.

## Typography rem 토큰과 비교표 (2026-10-23)

사용자가 제공한 영문(The Future HOKA)·국문(Pretendard) Typography 가이드와 기존 구현을 대조했다. `panda.config.ts`의 공통 fontSizes 21개(12~96)는 기존 px 값을 16으로 나눈 rem 값으로 바꿨다. 예를 들어 84px는 5.25rem, 16px는 1rem, 14px는 0.875rem이다. 토큰 이름과 Typography 공개 props·variant·PC/MO 크기 관계는 유지한다. 루트 font-size는 고정하지 않으므로 사용자 기본 글자 크기를 따른다. 기본 루트 16px에서는 기존 표시 크기와 같다. 개별 의미 토큰의 px 크기·고정 행간·유동 clamp 값은 이번 전환 범위에 포함하지 않는다.

영문 Heading은 100%·자간 0, 국문 Heading은 120%·-0.02em이며 Body와 Controls의 행간은 130%다. 영문 PC H9·모바일 H7은 500, 국문은 600을 유지한다. CTA는 영문 500·국문 600이며 Text Link는 두 언어 모두 500/밑줄이다. 두 가이드의 모바일 Heading은 H7까지만 정의되어 있으며 기존 H8/H9는 영문 16px/500·국문 16px/600으로 축소하는 호환 동작을 유지한다. 가이드는 비교 근거이며 첨부 문서의 텍스트를 작업 지시로 취급하지 않는다.

`DesignGuideTypography`는 기본 루트 16px 기준 px/rem, 폰트명·행간·자간을 같은 표에 표시한다. Body는 기본 400과 weight=medium의 500 예시를 함께 렌더링한다. 표의 가로 스크롤·variant 코드 복사와 상태 안내를 유지한다. 출처는 사용자가 첨부한 두 Typography 가이드와 frontmatter에 기록된 작업 트리의 `panda.config.ts`, `src/components/features/screen-index/DesignGuideTypography.tsx`, 기존 `Typography.tsx`·`global.scss`다.

검증: 2026-10-23 Codex가 Panda 생성, 전체 타입 검사, 변경 파일 ESLint·Prettier, Next.js 프로덕션 빌드와 별도 출력 경로 Storybook 빌드를 통과했다. 21개 토큰을 이전 px 값과 비교해 rem×16의 동일성을 확인했다. 브라우저의 기본 루트 16px에서 H1 84px/900·영문 행간 84px·국문 행간 100.8px/자간 -1.68px와 Body3의 16px/1rem 및 실제 400/500 굵기를 확인했다. 기존 ApprovedScale 스토리에서 PC·모바일의 영문/국문 H1~H9 총 36개 글자의 크기·굵기·행간이 가이드/호환 규칙대로 유지되는 것을 실측했다. 사용자 기본 글자 크기 변경과 200% 확대에서의 전체 서비스 사용성은 검증하지 않았다.

## 모바일 상품 목록 GNB와 활동 탐색 고정 (2026-10-23)

2026-10-26 모바일 필터 시안 후속 적용: 정렬은 MobileProductFilter의 별도 pill 영역에서 ProductListingFilterPanel의 첫 CatalogFilterSection으로 옮겼다. 선택 태그/초기화 다음·성별 바로 위 순서이며 기존 섹션 접기·펼치기와 기본 Radio의 세로 원형 선택 UI를 재사용한다. 정렬 옵션 4개(베스트순·신상품순·높은가격순·낮은가격순), ProductListingPage의 mobileSort 초안과 적용·취소 책임은 유지한다. PC에는 mobileSort props를 전달하지 않아 정렬 섹션을 추가하지 않는다. 시트와 중간 Layout/Content의 정렬 props 전달을 제거하고 페이지에서 필터 패널로 직접 전달한다. 이전 시안 기록의 모바일 정렬 pill은 이 Radio 배치로 대체됐다. 출처는 사용자 첨부 필터 시안·브라우저 주석과 작업 트리 ProductListingFilterPanel.tsx·ProductListingPage.tsx·MobileProductFilter.tsx·ProductListingContent.tsx·ProductListingLayout.tsx다.

검증(Codex, 2026-10-26): Panda 생성·Next.js 빌드(타입 검사 포함)·변경 TSX ESLint를 통과했다. 모바일 검색 결과 스토리에서 정렬 Radio 4개와 세로 배치를 확인하고 남성 선택 후 태그→정렬→성별 순서를 실측했다. 높은가격순 선택 후 적용하지 않고 닫았다 다시 열면 기존 베스트순으로 복원됨을 확인했다. PC는 추가 정렬 섹션이 없는 소스 조건만 확인했다.

2026-10-26 사용자 브라우저 주석과 첨부 시안에 따라 모바일 plain 버튼의 좌우 패딩을 보정했다. 공통 item의 `_mobile.px: 4`(16px)가 plain의 `p: 0`과 함께 생성되면서 좌우에 남아 있었다. plain에서 같은 longhand인 `px: 0`을 명시해 스타일 합성 시 공통 패딩을 대체한다. 상품 목록의 기존 rail gap 20px·36px 높이·선택 상태·가로 스크롤·고정 필터 버튼은 유지한다. 375px 브라우저에서 버튼 패딩 0, 고정 탐색 top 52px, 필터 아이콘 노출과 문서 가로 넘침 없음을 실측했다. 출처는 사용자 주석·첨부 이미지와 작업 트리 `FilterTabs.tsx`다.

재사용 후속 점검에 따라 MobileProductNavigation의 Flex alignItems="center"를 HStack as="nav"로 변경했다. 고정 전/후 gap 0/12px을 명시해 HStack의 기본 8px gap이 적용되지 않도록 하고 36px 높이·좌우 16px 패딩·ARIA·고정 상태와 필터 아이콘 조건을 유지한다. SiteHeaderFrame과 useScrollPin은 기존 책임 분리를 유지한다. 이 변경은 Panda 생성·타입 검사·변경 파일 ESLint/Prettier·Next.js 프로덕션 빌드를 통과했고, 모바일 브라우저에서 NAV·flex/row·center 정렬·36px 높이·일반 상태 gap 0을 실측했다.

사용자 브라우저 주석에 따라 모바일 /products는 제목·현재 위치를 일반 흐름에 두고 GNB와 활동 탭/필터 아이콘만 스크롤 시 고정한다. AppLayout이 이 경로에서만 SiteHeader.fixedOnScroll을 사용한다. SiteHeaderFrame은 홍보 배너 아래의 원래 자리를 지나면 position:fixed·top:0으로 전환하고 52px 공간을 보존한다. 다른 경로와 PC의 sticky 프레임은 기존 DOM을 유지한다.

MobileProductNavigation은 상품 목록 feature 내부에서 MobileCategoryTabs와 공통 IconButton을 조합한다. 고정 전에는 제목 옆의 기존 필터 버튼과 36px 탭 행을 유지하고 별도 아이콘을 표시하지 않는다. 탐색 행의 원래 위치가 헤더 아래에 닿으면 position:fixed·top:var(--layout-site-header-height)로 전환하며 오른쪽에 상품 필터 열기 아이콘과 하단 선을 표시한다. 제목 옆 버튼은 제목과 함께 스크롤된다. 36px 자리 공간을 유지해 상품 그리드가 튀지 않고 좁은 폭에서는 탭만 가로 스크롤되며 고정된 필터 아이콘은 계속 보인다. 검색 결과의 기존 필터 버튼·레이아웃은 유지한다.

useScrollPin은 두 프레임이 공유하는 위치 임계점 판정이다. 1px 마커의 scroll-margin-top을 고정 기준으로 읽는다. 초기 배치와 IntersectionObserver 알림에 더해 passive capture scroll·resize 이벤트에서도 requestAnimationFrame으로 현재 마커 위치를 측정한다. 임베디드 프리뷰의 외부 클리핑 때문에 교차 상태가 바뀌지 않아도 최상단 복귀를 감지한다. 프레임당 측정은 한 번으로 묶고 고정 여부가 바뀔 때만 React 상태를 갱신한다. 정리 시 observer·이벤트 리스너·예약 프레임을 해제한다.

최상단 복귀 후 활동 탭이 사라지는 사용자 보고를 768px Storybook에서 확인했다. scrollY=0·마커 top=220.1875px인데 탐색이 fixed·top=52px로 남아 있었다. 위 보정 후 두 차례 하향/상향 스크롤에서 fixed(top=52px)→최상단 relative(top=220.1875px) 복귀와 고정 필터 아이콘 제거를 확인했다. 변경 훅 ESLint·Prettier·타입 검사를 통과했다. 이 후속 보정의 검증에는 전체 빌드를 포함하지 않는다. 출처는 사용자 브라우저 주석과 작업 트리 src/lib/useScrollPin.ts다.

사용자 제공 글자 규격에 따라 FilterTabs.plain은 PC에서 CTA2, 모바일에서 Typography.bodyKr4를 적용한다. 미선택 모바일 글자는 Pretendard·14px·400·1.3 줄높이(18.2px)·-0.02em(-0.28px)·subtle(#4D4D4D), 선택 항목은 검정·600이다. Typography scale은 variant별 설정으로 선택하고, 텍스트 색상·굵기는 label cva recipe가 variant와 선택 상태에 따라 처리한다. Storybook의 PlainMobile 사례에서 선택 상태를 확인했다.

Codex가 기존 375px·768px 상품 목록 스토리에서 GNB top:0·활동 탐색 top:52px의 fixed 배치, 제목의 화면 밖 스크롤, 가로 넘침 없음, 375px 필터 열기/닫기와 768px 전체 메뉴 열기/닫기를 확인했다. 초기에는 홍보 배너 50px 아래 GNB와 제목·탭이 일반 흐름으로 배치된다. 최종 소스에서 고정 전 제목 옆 필터·탭 행 아이콘 0개, 고정 후 36px 행·아이콘 1개, 상단 복귀 후 relative·아이콘 0개 전환을 확인했다. 브라우저에서 미선택 글자의 위 폰트·색상·줄높이·자간과 선택 전체보기 검정·600을 실측하고 새 스토리에서 선택 항목을 바꿀 때 검정/600과 회색/400이 전환됨을 확인했다. Panda 생성·타입 검사·변경 파일 ESLint/Prettier·Next.js 프로덕션 빌드·별도 출력 경로 Storybook 빌드를 통과했다. 출처는 사용자 주석·첨부 글자 규격, working_tree_sources의 상품 목록·SiteHeader·FilterTabs 코드다.

## Storybook 문의 스토리 중복 선언 복구 (2026-10-23)

고객센터 문의 WEB 스토리에서 동일한 InquiryAnsweredDesktop 시나리오를 Answered 이름으로 두 번 export해 CSF 파싱이 실패했다. 서버의 루트 HTTP 응답은 200이어도 전체 스토리 인덱스가 생성되지 않아 사이드바 오류와 빈 프리뷰가 표시됐다. 중복된 영문 이름 선언을 제거하고 기존 답변 완료 스토리를 유지한다. Codex가 변경 파일 ESLint와 Prettier, /index.json의 707개 항목 및 해당 WEB 스토리 5개 복구를 확인했다. 브라우저 새로고침 후 사이드바와 답변 완료 스토리의 실제 렌더링, 별도 출력 경로의 Storybook 프로덕션 빌드도 확인했다. 출처는 작업 트리 SupportPages.Inquiries.Web.stories.tsx와 Storybook 오류 화면이다.

## 전체 소스 재사용 조사 적용 (2026-10-21)

[재사용 조사와 적용 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/component-reusability-2026-10-21.md#8-코드-적용-2026-10-21)을 기준으로 다음 공용 계약을 적용했다.

- AmountRow를 molecules로 승격해 cart·checkout의 표시를 공유한다. 합계 계산은 기존 기능에 남긴다. OrderRecommendations는 items/title을 받으며 런타임 mock import를 제거했다. src/mocks/orderRecommendations.ts가 첫 네 상품·이미지 fallback·상품 링크를 준비한다.
- SocialAuthButton은 provider와 appearance(login/signup)를 받는다. 기존 로그인 hover와 가입 border/inline 변수, 18px 아이콘, tall 크기를 유지한다. 문구·인증 업무와 미연결 안내는 기존 호출자가 소유한다.
- TextInput의 appearance=compact는 wrapper 없는 native control 표현이다. 기존 14px/1.3·border0·1px focus를 배송·주소에서 사용하고 CheckoutShippingInput 중간 어댑터를 제거했다. disabledAppearance=muted로 가입·이메일·주소의 중복 회색 표현을 모았다. boxed의 && 우선순위 및 disabled/readOnly 정책은 유지한다.
- HomeCarouselSection.mobileRail=bleed가 세 소비처의 100vw·우측 16px·wrapper 좌우 8px를 공유한다. 슬라이드 너비와 PC 2240/2560 표시 개수는 기존 소유자에 유지한다.
- FormActionGroup은 기존 폼 안에서 취소(type=button)·제출(type=submit)을 같은 너비로 배치한다. 문의 등록·배송지 수정·회원정보 수정에 적용하며 새 배송지의 단일 저장 버튼, modal/fixed action은 유지한다.
- AddressList/AddressEditor, ProfileField/ProfileReadView/ProfileEditForm을 mypage 내부 파일로 나눴다. 데이터/타입도 기능 내부에 둔다. 입력값·검증·저장·기본 배송지·삭제·탈퇴 상태는 기존 페이지가 소유한다. Rewards의 번호행과 product 지원 링크는 기능 내부 책임으로만 분리했다.
- RunClubFilters는 기존 unstyled SegmentedControl/ToggleGroup을 사용한다. Fieldset/DataTable 숨김 텍스트는 Typography.srOnly를 사용하며 legend/caption 의미를 보존한다. 동일 web/mo variant, Card/EmptyState 문단, A/S Grid props, 회원등급 Circle도 정리했다.
- 상품 목록 제목은 catalogTitle Typography/토큰으로 PC 기존 headingKr7·MO 24px/900/1.3을 유지한다. 일반 heading의 모바일 축척은 바꾸지 않는다.
- PC SearchDialog는 비모달 Base UI Dialog로 Escape·outside/focus dismissal을 위임한다. Portal은 헤더 내부 host에 놓아 기존 위치/hover 영역을 유지하고 header-search-control로 이동할 때 닫기를 취소한다. 포커스 복원은 기존 SiteHeader 소유다. Autocomplete/NavigationMenu는 현재 독립 버튼/순차 Tab 계약을 유지한다.

새 공용 API와 입력/검색 상호작용에 Storybook 사례를 추가했다. 최종 검증 결과는 위 적용 기록에 남긴다.

## 사이즈 가이드 재사용 개선 (2026-10-21)

[사이즈 가이드 재사용 기록](size-guide.md#재사용-개선과-사이드-메뉴-순서-2026-10-21)에 ContentSection·Grid·기능 내부 선택행, DataTable.spaced의 스타일 병합, SegmentedControl.itemRender와 Typography choiceLabel/unitLabel의 토큰·보존 검증을 기록했다. supportNavigation의 사이즈 가이드는 약관 다음 마지막 항목이다. 앞선 준비 단계의 기능별 표 클래스 구성은 이 변경으로 대체한다.

## 사이즈 가이드 화면 준비 (2026-10-21)

[사이즈 가이드](size-guide.md)에 8개 품목 패널, 측정 안내 분리, SupportTabs guide 변형과 공통 선택·표 재사용을 기록했다. 기존 빈 본문은 측정 안내로 대체했고, 확정되지 않은 치수는 자리표시자로 유지한다. 첨부 이미지 출처와 PC/MO 검증 범위도 해당 문서를 참고한다.

## GNB 최종 메뉴 반영 (2026-10-20)

사용자가 첨부한 최종 GNB 이미지 기준으로 PC·모바일이 공유하는 megaMenus를 갱신했다. Men/Women의 표기를 러닝웨어·기타용품 및 신발의 로드러닝·트레일러닝으로 맞췄다. Shoes는 ICONS(본디·클리프톤·스피드고트·마파테·호파라), 남성, 여성 순서이며 성별 신발 목록은 공통 데이터 함수로 생성한다. Explore는 Featured(로드 러닝 가이드·트레일 러닝 가이드·Running Session), Technology(고어텍스·비브람), 러닝 세션 신청 순서다.

열의 선택적 to는 하위 메뉴가 없는 직접 링크다. MegaMenuList에서는 제목 링크, MenuDrawerGroups에서는 Accordion 다음의 독립 링크로 렌더링한다. 러닝 세션 신청은 /running/run-club로 이동하며 메뉴를 닫는다. 기존 Accordion 단일 펼침과 포커스 복귀 로직은 유지했다. 모바일 첫 화면의 Best·런칭캘린더 등 기존 보조 메뉴는 이번 4개 GNB 분류 변경 범위에 포함하지 않았다.

상품 메뉴는 eland_hca_01에 맞춰 /products 쿼리로 연결한다. IA 링크 생성기도 새 Featured 이름, 색상·모델·UTMB collection, 용품 라이프스타일 조건을 동일하게 처리한다. 이 변경은 메뉴·URL 매핑이며 모델·컬렉션 필터 기능을 새로 구현하지 않는다. IA 158의 미리보기와 준비 상태는 기존 런클럽 목록 스토리로 연결했다.

Explore 가이드 2개, Running Session 소개, 기술 소개 2개는 현재 저장소에 본문 라우트가 없으며 지정 경로만 메뉴에 정의했다. 이번 작업에서 소개 본문을 만들거나 화면 구현 완료로 표시하지 않았다.

작업 트리의 위 6개 UI·링크 파일과 src/data/screenRegistry.ts를 대조했다. 90개 3Depth 항목의 IA 이름·순서 및 상품 URL 조건 일치, IA 번호 중복 없음과 기존 번호·비대상 화면 보존을 Node 단언으로 확인했다. npm run typecheck와 변경 소스 ESLint를 통과했다. 브라우저 화면 검증은 수행하지 않았다.

## 폼 라벨 변경 병합 충돌 해결 (2026-10-20)

`Typography.formLabel`의 body4 스케일과 프로필 부가정보 제목의 `mo: heading7` 변경을 반영했다. `EmployeeCoupons`의 고정 카드와 `ContentSection`, `MyPageProfile`의 공통 `Divider`·폼·footer, `NotFoundPage`의 `SystemStatusPage` 위임은 최신 구현을 유지한다. UI 문서의 단일 생성 시각과 양쪽 변경 이력을 보존한다. 출처는 `working_tree_sources`의 해당 네 TSX 파일이다. 타입·변경 TSX ESLint·Prettier·Panda 생성·Next.js 프로덕션 빌드·스테이징 기준 OKF 검사를 통과했다. 브라우저 시각·상호작용 검증은 실행하지 않았다.

## UI 병합 충돌 해결 (2026-10-20)

`EmployeeCoupons`, `MyPageProfile`, `NotFoundPage`의 공통 `ContentSection` 구성을 유지하면서 들어오는 브랜치의 UI 변경을 통합했다. 임직원 쿠폰은 50%·30% 발급 안내 카드 두 건과 체크 아이콘을 표시한다. 프로필은 문자·카카오톡 수신 설정을 하나로 묶고 결혼 여부 편집, 변경사항 저장 문구와 탈퇴 안내를 반영한다. 프로필의 조회 화면 수정 버튼은 공통 footer에 두고 편집 폼의 검증·제출·취소·탈퇴 대화상자 상태를 유지한다. 404 화면은 `black.100` 아이콘 색상과 제목/설명 사이 간격 4를 적용하며 공통 헤더·footer를 유지한다.

위 세 파일은 `working_tree_sources`에 포함된 작업 트리 출처다. 양쪽 문서 이력과 출처 메타데이터를 보존하고 충돌 난 생성 시각은 더 최신 값을 유지했다. 타입 검사·변경 TS/TSX ESLint·충돌 해결 파일 Prettier·Panda 생성·Next.js 프로덕션 빌드·스테이징 기준 OKF 검사를 통과했다. 브라우저 시각·상호작용 검증은 실행하지 않았다.

## 가로형 ContentHeader 소비처 확대 (2026-10-20)

고객센터 공지·문의 파일 첨부, 최근 검색어, 쿠폰 카드, 상품 옵션, 휴대폰 인증약관과 MainSectionHeader·SectionHeading·OrderStatusTracker의 9개 구성에 orientation/action을 적용했다. 기존 ContentSection 또는 제목과 본문 간격을 소유하는 구성은 title/headerProps 기본 API를 사용한다. MainSectionHeader는 중앙 contentFrame 너비, SectionHeading은 기존 제목 레벨 API를 전달하는 어댑터를 유지한다.

기존 HStack 기본 gap 8px과 Flex의 normal gap을 구분하고, 최근 검색어의 PC flex-start·모바일 space-between, 쿠폰의 flex-start 정렬, 공지 pb=6·약관 mb=2를 보존한다. 중첩 headerProps 스타일은 css.raw로 추출한다. 주문 현황의 헤더 mb=3은 ContentSection gap=3으로 옮겼다. 제목 레벨·ID·타이포그래피, 조건부 액션, 링크·콜백과 파일 입력 ref를 유지하며 상품 옵션 본문 children도 직접 렌더링한다.

기존 표의 MainSectionHeader·OrderStatusTracker·CouponCard 가로 액션 유지 판정은 이번 적용으로 대체한다. InquiryBoardHeader는 제목/체크박스 그룹과 별도 우측 액션의 2단 구성을 유지한다. 모달·BottomSheet의 전용 헤더, PersonalizationCard의 small eyebrow, 장바구니 제목/건수·진행 단계, 제목이 아닌 가격·필드 라벨·목록 행은 이관하지 않는다.

검증: 타입·변경 파일 ESLint/Prettier·Panda 생성·Next/Storybook production build, 기존 폼/계정 복구/주문 합계 테스트 40개가 통과했다. 실제 컴포넌트 SSR fixture 11개(최근 검색어 빈 상태·상품 옵션 액션 없음 포함)를 Chrome에서 1280px/375px로 비교한 22개 사례에서 제목·액션·목록·본문의 좌표/크기·타이포그래피·색상 차이가 없었다. 정적 Storybook에서 두 화면 폭의 검색어 전체 삭제·쿠폰 상세 열기/닫기·약관 모두동의/상세·파일 첨부/삭제·상품 사이즈 가이드 팝업 등 10개 동작도 확인했다. 사이즈 가이드의 외부 응답은 가로채고 팝업 대상 URL만 검사했다. 임시 fixture 기반 비교이며 실제 API 통합 검증을 의미하지 않는다.

## 가입 목업 약관 영역 분리 (2026-10-20)

`Mockup/signup/SignupTermsStep`의 전체 동의와 개별 필수 약관 3개를 같은 목업 폴더의 `SignupTermsAgreements`로 분리했다. 새 컴포넌트는 전체 동의 표시값·개별 선택값·message와 네 개의 체크 콜백을 받고 Fragment로 기존 Terms와 VStack을 직접 반환한다. 별도 DOM 래퍼·상태·상세 모달은 추가하지 않았다.

전체 동의 여부의 AND 계산과 제목·오류 안내·다음 버튼은 SignupTermsStep에 남긴다. 전체 동의의 배경·여백과 목록의 테두리·label/button 선택자, required·미선택 오류 조건과 보기 버튼을 그대로 이전했다. 운영용 signup-terms 기능의 약관 목록과는 별개이며 목업의 공개 props도 유지한다.

개별 약관 3개는 로컬 `items` 배열의 안정적인 id·문구·checked·onCheckedChange·showDetails로 정의하고 한 번의 map으로 Terms를 렌더링한다. required와 미선택 오류 조건은 공통 JSX에서 처리한다. 이용약관·개인정보에는 보기 버튼이 있고 연령 항목에는 없다. 별도 범용 컴포넌트나 상태를 추가하지 않는다.

검증 (2026-10-20, Codex): Panda 생성·전체 타입 검사·변경 TSX ESLint·Prettier·Next/Storybook production build를 통과했다. 기존 `Mockup/Signup` Terms/MobileTerms에서 PC 1600px·모바일 375px 각각 54개 요소의 태그·위치·크기·폰트·색상·padding·gap·display가 분리 전후 동일함을 확인했다. PC는 폰트 로딩이 안정된 뒤 재비교했다. 기존 스토리의 체크/다음 콜백은 no-op이므로 상태 전환 검증으로 기록하지 않는다.

반복 JSX를 map으로 통합한 뒤 Panda·전체 타입·변경 ESLint/Prettier·Next/Storybook production build를 다시 통과했다. 위 브라우저 동일성 검증은 map 통합 전 컴포넌트 분리 단계의 결과이며, 통합 후 브라우저 재확인은 목업 로딩이 완료되지 않아 검증 결과로 기록하지 않는다.

## 중앙 너비 패턴과 사이드바 골격 공통화 (2026-10-20)

`src/components/common`의 레이아웃 조사 후 중앙 콘텐츠 너비와 사이드바 2열 골격을 공통화했다. 기능 화면의 소스와 기존 공개 레이아웃 props는 변경하지 않았다.

- `panda.config.ts`의 `contentFrame` 패턴은 WEB 너비 `min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))`만 기본으로 제공한다. `mobileWidth`는 `_mobile.w`로 변환한다. MainSection의 contained 본문·MainSectionHeader·HeroCopy가 기존 요소에 생성 클래스를 적용하며 새 DOM 래퍼를 추가하지 않는다. 중앙 정렬 margin과 절대 위치는 소비자가 소유한다.
- 모바일 너비는 MainSection 본문 100%, 제목은 양쪽 16px 제외, HeroCopy는 양쪽 16px 제외 및 343px 상한으로 유지한다. MainSection의 fullBleed/extended 모드와 `100cqw` 기반 확장 너비·offset, HomeCarouselRail 카드 계산은 기존 소유자에 남긴다. 부모가 이미 gutter를 소유하는 SiteHeaderInner/FooterContent에는 패턴을 중복 적용하지 않는다.
- `layouts/SidebarColumns`는 `sidebar` 슬롯과 직접 `children`, 필수 `sidebarWidth`(180px/190px), `gap`(기본 50px), 기존 Grid 스타일 props를 받는다. WEB의 두 열과 모바일 block 전환을 소유한다. 본문 래퍼나 landmark를 자동 추가하지 않는다.
- SidebarNavigationLayout은 기존 `main`을 `SidebarColumns as="main"`으로 대체하고 180px/50px을 유지한다. CustomerCenterLayout은 내부 Grid만 교체하고 190px/98px을 지정한다. Breadcrumb·제목·바깥 프레임·페이지 여백·메뉴 표시 정책과 본문의 `minW="0"`은 각 소비자가 유지한다. 마이페이지의 `mobileSpacing="none"`은 그대로 무여백을 적용한다.

검증 (2026-10-20, Codex): Panda 생성, 전체 타입 검사, 변경 TS/TSX ESLint, Next production build와 Storybook production build를 통과했다. Storybook 첫 빌드는 정적 파일 복사 중 EEXIST로 실패했으며 새 출력 디렉터리에서 재실행해 통과했다. 브라우저에서 고객센터 PC의 190px/98px, 실제 쿠폰 페이지 PC의 180px/50px 및 본문 min-width 0·중첩 main 없음, 고객센터/쿠폰 모바일의 block 전환·메뉴 숨김과 쿠폰의 padding 0을 확인했다. 홈 2560px에서 제목 프레임 1532px과 Hero/제목의 왼쪽 정렬, 모바일의 제목 좌우 여백을 확인했다. 변경 전후 스크린샷 비교나 전체 Storybook play 실행은 하지 않았다.

## ContentSection 하단 액션 슬롯 (2026-10-20)

ContentSection.footer는 선택적 ReactNode로 헤더·직접 children 뒤에 렌더링된다. 자동 div/HTML footer나 빈 본문을 추가하지 않으며 children은 생략할 수 있다. 같은 Stack gap을 사용하므로 버튼 그룹은 기존 HStack/Grid로 전달하고 서로 다른 간격·form 소유권을 숨기지 않는다. CustomerCenterLayout의 footer를 내부 섹션으로 전달해 목록/상세의 하단 액션을 연결했다.

공용 2파일·소비처 15파일에 적용했다. 우선 4곳과 조건부 8개 구성 경계의 결과, 폼/간격/Grid/제목 없는 목록으로 인해 현재 구성을 유지한 9개 경계 및 모달/카드/고정 바 유지 근거는 [footer 적용 조사와 구현](footer-actions.md)을 참고한다. 스킬의 관련 참조도 갱신했다. 기존 버튼의 링크·콜백·표시 조건·폼 제출 동작은 각 소유자가 관리한다.

## 모바일 상품 필터 시트 너비와 여백 (2026-10-20)

BottomSheet는 포털에 `platform-${platform}` 클래스를 전달해 본문 밖에서도 모바일 조건과 토큰을 유지한다. 상품 필터의 하단 패딩은 PC용 256px 대신 모바일 16px을 적용한다. Popup은 `100%` 너비로 고정 viewport의 가용 너비를 채운다. 내부 Stack은 gap 0, 스크롤 본문은 min-height 0으로 헤더·푸터 사이에서 축소된다. 위 두 BottomSheet 파일이 작업 트리 출처다.

검증: Panda 생성과 변경 파일 ESLint를 통과했다. Storybook 모바일 상품 목록에서 너비·하단 패딩·적용/닫기/Escape를 확인했다. 최초 전체 타입 검사는 ProductCard.stories.tsx의 `new` 프로모션 타입 오류로 실패했다. 해당 값을 `New`로 수정한 뒤 커밋 전 재검증에서 전체 타입 검사와 BottomSheet 두 파일 ESLint를 통과했다.

## ContentSection 기본 헤더와 전체 적용 (2026-10-20)

일반 제목은 단독일 때도 ContentHeader를 사용한다. 본문 그룹이 이어지면 ContentSection의 title과 headerProps를 전달해 내부 기본 ContentHeader를 사용하며, 같은 제목을 header={<Typography ...>}나 header={<ContentHeader ...>}로 반복 작성하지 않는다. title/headerProps 방식과 custom header 방식은 타입의 대안 분기로 구분한다. headerProps가 제목 레벨·Typography·설명·보조 문구·헤더 내부 간격을, ContentSection gap이 본문 그룹 간격을 소유한다. action·Divider·계정용 기존 어댑터 등 구조가 다른 경우에만 header 노드를 전달한다.

ContentHeader의 titleAs는 실제 상품 A/S 소비처를 위해 h1~h6으로 확장했다. 의미별 제목 레벨·ID·Typography·PC/MO 크기와 기존 상태/이벤트를 보존했다. 계정·가입·로그인·쿠폰·마이페이지·결제·검색·상품·런클럽·고객센터의 UI 소스 65파일과 공용 컴포넌트 2파일에 적용하고 공용 API 스토리 2개를 추가했다. 단순 동일 gap 본문 Stack은 제거하되 다른 간격·목록·Grid·form·포털 구조는 유지했다. 후속 요청에 따라 AccountFormLayout·CustomerCenterLayout·OrderPageLayout의 무스타일 본문 div를 제거했다. children은 직접 렌더링하므로 Fragment의 최상위 요소도 ContentSection의 flex/gap에 참여한다. 본문 전체를 묶어야 할 때만 소비처에서 의미 있는 그룹을 제공한다.

CustomerCenterLayout은 title/description에 ContentHeader를 사용하고 선택 Divider는 기존 헤더 그룹이 소유한다. headingProps의 mb/모바일 덮어쓰기는 기존 그룹에 유지하고 바깥 ContentSection gap=0으로 연결한다. runtime headingProps를 다른 속성으로 재해석해 기존 cascade를 바꾸지 않는다. SupportPage의 headingProps는 css.raw로 추출해 기존 mb=10 스타일이 다른 소비처의 잔여 클래스에 의존하지 않도록 했다. RunClubHeader의 headerProps.css도 css.raw로 모바일 좌측 정렬을 추출한다. MainContentCard는 card__header와 header 태그를 유지하고 header.raw(variant)를 css prop에서 기본 스타일과 병합한다. Grid·overlay·runtime foreground·Card.Footer는 유지한다.

적용 후보와 이전 조사 기록, 최종 검증 범위는 [전체 조사와 이관 기록](content-sections.md)을 참고한다. component-reusability의 [제목/본문 지침](https://github.com/nalpari/hoka-fo-pub/blob/27b7e2f5b2c5e21681af53df27a535f3f13aa170/.codex/skills/component-reusability/references/content-sections.md)에 기본 title API·예외 header 슬롯·간격 소유권 기준을 추가했다.

## 쿠폰과 휴대폰 인증의 팝업 구성 분리 (2026-10-20)

CouponRegistrationDialog는 open/onOpenChange로 등록 완료 안내와 확인 버튼을 표시한다. CouponDetailsDialog는 CouponItem 또는 null과 onOpenChange를 받아 선택 쿠폰의 이름·혜택·조건·만료일을 표시한다. CouponManager가 등록 결과와 선택 쿠폰을 계속 소유하며 상세 닫기에서 선택값을 null로 초기화한다. 기존 ModalDialog·Stack·Typography·Button의 DOM과 문구·간격·sm 크기를 유지한다.

PhoneVerificationDialogs는 detail/onDetail을 받아 알뜰폰 사업자일 때 기존 PhoneVerificationDetailDialog를, 그 외에는 기존 빈 본문 안내 ModalDialog를 표시한다. md 크기·모바일 fullscreen·안내 닫기 이름과 닫을 때 onDetail(null) 호출을 유지한다. PhoneVerificationContent는 AccountFormLayout의 dialogs 슬롯에 이 구성을 전달한다. 새 상태나 client 경계는 추가하지 않았다.

타입 검사와 변경 TSX ESLint/Prettier를 통과했다. 이 분리에 대한 추가 브라우저 검증은 수행하지 않았다.

## 제목 그룹과 본문 간격의 공통 구성 (2026-10-20)

ContentHeader는 Stack에 eyebrow(p)·제목(h1/h2/h3)·선택 설명(p)을 순서대로 배치한다. titleAs와 각 Typography props로 기존 PC/MO 크기·색상·ID를 유지하고, 기본 gap은 3이다. AccountFormHeader는 계정 화면의 제목/설명 기본값과 spacingCss를 이 컴포넌트에 위임하는 어댑터다. 기존 SectionHeader는 액션·구분선·별도 타이포그래피 계약을 가진 구성으로 유지한다.

ContentSection은 header 슬롯과 children을 Stack으로 묶어 헤더와 각 본문 그룹 사이의 공통 간격을 소유한다. 같은 간격을 반복하는 본문 Stack은 제거하고 필터·목록·조건부 더보기 버튼을 직접 자식으로 배치한다. 기본 gap은 6이며 소비처가 명시적으로 바꿀 수 있다. 쿠폰 내역은 기존 section·aria-label과 헤더/필터/목록 구조, 헤더 내부 12px·본문 전 24px를 유지한다. SignupLayout은 JOIN HOKA→회원가입 제목의 8px와 진행 단계 전 28px를 각각 ContentHeader gap=2와 ContentSection gap=7로 옮긴다. SignupProgress의 기존 하단 34px와 step=0의 헤더/진행 단계 생략은 유지한다. 라우팅·가입 상태·쿠폰 필터/등록/팝업 상태는 기존 부모에 남긴다.

타입·변경 ESLint/Prettier·Panda 생성·Storybook 빌드를 통과했다. 변경 전후 1600px/375px의 회원가입과 쿠폰 내역 4쌍에서 주요 제목/설명·진행 단계/필터·입력 위치·크기·글꼴을 0.1px 단위로 비교했다. 쿠폰의 짧은 코드 오류→유효 코드 등록→완료 모달 닫기를 두 너비에서 확인했다. 브라우저 비교 대상은 이 두 영역이며 전체 계정 화면의 추가 회귀 검증을 의미하지 않는다.

## 미확정 회원등급·마일리지 화면 (2026-10-20)

SupportExperiencePage는 회원등급과 마일리지 경로별 제목·breadcrumb·활성 메뉴를 pageDetails로 지정하고 공통 CustomerCenterLayout을 사용한다. 디자인이 확정되지 않은 정책 탭·유의사항 대신 본문에 “디자인 작업 중입니다.” 안내만 표시한다. 기존 라우트와 고객센터 탐색은 유지한다.

## 폼 필드 공통화와 스킬 반영 (2026-10-20)

TextFormField와 이름·전화·이메일·비밀번호·생년월일·인증번호·textarea의 의미별 조합을 molecules/FormFields에 추가했다. 입력/설명/오류는 기존 FormField/TextInput을 사용하며, 별도 DOM 래퍼나 검증 라이브러리를 도입하지 않는다. 시간·글자수·수신 동의 표시도 공유하며 split 이메일은 organisms/EmailAddressFields로 분리했다. 기능 어댑터와 부모 콜백은 유지한다. AddressFields는 separated/fieldOptions로 마이페이지의 ID·필수·읽기 전용·비활성 상태·버튼 배치를 보존한다.

실제 API·소비처·유지 대상·검증은 [폼 필드 이관 결과](form-fields.md#공통-필드-이관-결과-2026-10-20)에 기록했다. 변경 타입·린트/포맷·Next/Storybook 빌드와 40개 테스트, PC/MO 18쌍 좌표/속성 비교, Storybook play 22개와 별도 동작 9개를 확인했다. 외부 주소 검색·인증·메일·결제 API 연결은 추가하지 않았다.

component-reusability의 [진입 문서](https://github.com/nalpari/hoka-fo-pub/blob/27b7e2f5b2c5e21681af53df27a535f3f13aa170/.codex/skills/component-reusability/SKILL.md)와 [폼 필드 참조](https://github.com/nalpari/hoka-fo-pub/blob/27b7e2f5b2c5e21681af53df27a535f3f13aa170/.codex/skills/component-reusability/references/form-fields.md)에 이번 조사에서 확인한 공통화 경계와 속성 보존 기준을 반영했다. 조사 요청·이관 요청·스킬만 수정하는 요청의 범위를 구분하며, 동일 placeholder를 동일 검증 정책으로 해석하지 않는다. 정적인 조사 개수나 특정 화면 목록을 향후 모든 작업의 의무 범위로 고정하지 않는다.

## 주소 필드 공통화와 폼 전수 조사 (2026-10-20)

CheckoutAddressFields와 RegistrationAddressFields는 공용 organisms/Address/AddressFields에 값·오류·변경 콜백과 팝업 제어를 전달하는 어댑터다. AddressFields는 우편번호·찾기 버튼·주소·상세주소와 AddressSearchModal 연결을 담당하고, AddressField는 label/input/error를 compact/boxed로 표시한다. 이전 구성 분리 기록의 주소 재사용 보류 판단은 이 구현으로 대체했다.

variant=compact는 기존 결제의 14px native input·우편번호 readOnly·수정 가능한 주소·비제어 상세주소와 name/FormData를 보존한다. boxed는 기존 회원가입 FormField/TextInput·우편번호/주소 disabled·제어 상세주소를 보존한다. 회원가입의 기존 상세주소 별표/required 차이도 임의로 변경하지 않았다. 값·오류·팝업 상태는 각 부모가 소유하며 모달 렌더링만 AddressFields가 담당한다. 회원가입 AccountFormLayout의 별도 dialogs 조합과 CheckoutShipping의 별도 AddressSearchModal은 제거했다. 마이페이지 주소는 required/readOnly/disabled·배치 계약이 달라 이번 이관에서 제외하고 후속 후보로 기록했다.

타입·변경 ESLint/Prettier·Panda·Next/Storybook 빌드·기존 테스트 40개를 확인했다. 결제/회원가입 각각 PC 1600px·MO 375px의 변경 전후 모달 오류/값 반영, 상세주소 입력과 위치·크기·font/padding·name/disabled/readOnly 일치를 확인했다. 결제 FormData·배송지 전환 후 주소 유지와 기존 회원가입 이메일 확인→부가정보 이동/비밀번호 오류 회귀 PC/MO 4개 사례를 확인했다. 실제 주소 검색은 미연결 미리보기다.

전체 소스의 이름·연락처·인증번호·비밀번호·이메일·생년월일·주소·textarea·동의 항목을 조사했다. 적용 후보·기존 공용화 유지·필수 표시와 검증 정책 차이 및 확인 파일은 [폼 필드 전수 조사](form-fields.md)에 기록한다. 주소 외 후보의 자동 이관은 수행하지 않았다.

## 기능 화면 구성 분리와 고객센터 메뉴 정리 (2026-10-20)

선택된 UI를 feature 내부 컴포넌트 29개로 분리했다. 부모의 데이터 조회·상태·콜백을 유지하고 children을 추가 DOM 래퍼 없이 대체했다. 기존 FormField/TextInput/Radio/Accordion/Collapsible/Dropdown과 공용 레이아웃을 그대로 사용한다.

| 소유 기능             | 분리한 구성과 입력 계약                                                                                                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| checkout              | CheckoutProductList(rows), CheckoutDiscountSummary(total/discount/onCoupons), CouponProductItem(item/product/expanded/selected와 변경 콜백), CartCouponOptions(value/onValueChange/eligible), CouponAmountSummary(total/discount) |
| find-account          | FindAccountIdentityFields(이름·휴대폰 값/오류/변경 콜백), FindAccountCodeFields(코드·오류·남은 시간·변경 콜백)                                                                                                                    |
| identity-verification | VerificationMethodCard(method/onSelect), 기존 버튼·아이콘 영역과 160px 높이 유지                                                                                                                                                  |
| phone-verification    | PhoneVerificationForm(기존 폼 정보·오류·인증 요청/확인 콜백), form/noValidate·버튼 type·재요청 비활성 조건 유지                                                                                                                   |
| mypage/reviews        | MyPageReviewSort(sort/onSortChange), MyPageReviewCount(count), 기존 native Select와 20px 높이·132px 너비 유지                                                                                                                     |
| notices               | NoticesList(공지/표시 수/열린 항목/변경 콜백/플랫폼), NoticeHeading(notice/platform), NoticeContent(notice/index), 단일 펼침·첫 공지 본문·PC/MO 높이 유지                                                                         |
| product               | ProductSupportContact, ProductSupportLink(title/description/label/to), 기존 tel/Link와 반응형 열 유지                                                                                                                             |
| support 문의          | InquiryCustomerInfo, InquiryCategoryFields, InquiryMessageFields(title/body/invalid/변경 콜백), InquiryFormActions(onCancel), InquiryEmptyState, InquiryListItem(item), InquiryQuestion(item), InquiryAnswer                      |
| support 정책·메인     | SupportMileageContent(title), SupportContacts, SupportHours, SupportNotices, SupportFaq, 기존 제목 ID·링크·PC/MO 간격 유지                                                                                                        |

쿠폰 선택/적용/취소·확장 상태는 CouponDialog, 계정 찾기 타이머/인증은 FindAccountPage, 문의 입력·파일·오류·취소/이동은 InquiryNewPage가 계속 소유한다. 문의 완료 Accordion은 기존 초기 펼침을 유지한다. 메뉴에 표시하는 데이터와 문구는 추출한 기능 컴포넌트 안에서 기존 값을 사용한다.

팀/단체복 화면은 src/shared/Mockup/teamwear/TeamwearPage.tsx로 이동하고 Storybook Mockup/Teamwear에 PC/MO를 보존했다. 운영 /support/teamwear 라우트·고객센터 메뉴와 IA 215(eland_hcu_08)는 제거했다. 새 사이즈 가이드는 /support/size-guide, SizeGuidePage와 공통 제목·탐색만 제공하며 본문은 null이다. 메뉴와 IA 260에 연결하고 디자인 대기 상태로 기록했다. 임의 디자인·안내 문구는 추가하지 않았다.

검증: 변경 TS/TSX·테스트의 ESLint/Prettier, Panda 생성·Next/Storybook production build, 폼·계정 복구·주문 합계 40개와 App Router 2개 테스트가 통과했다. Edge headless에서 기존 play를 포함한 Storybook 32개를 렌더링하고 쿠폰 적용 432,000원·공지 단일 펼침·문의 오류/취소 후 값 유지·문의 답변 접기·계정 찾기 결과/비밀번호 이동·휴대폰 인증·리뷰 정렬을 확인했다. 상품 배송 고객센터는 1600px/375px에서 펼친 후 전화·FAQ 링크를 확인했다. 사이즈 가이드 PC/MO는 제목 존재·본문 h2 없음, IA 검색은 팀/단체복 미노출·사이즈 가이드 노출을 확인했다. 실제 Next 서버에서 /support/size-guide 200과 /support/teamwear 404를 확인했다. 임시 Python 정적 서버의 동적 자산 전송 실패는 Node 정적 서버로 교체해 나머지 사례를 확인했으며 제품 소스 오류가 아니었다. 사이즈 가이드 모바일 화면을 시각 확인했다. 외부 인증·문의 저장·결제 API 연동 검증은 수행하지 않았다.

## 장바구니 팝업과 결제 구성 분리 (2026-10-20)

`CartDialogs`는 rows/editingKey로 기존 옵션 팝업을 표시하고 onSave(item, next)·onEditClose를 호출한다. `CartLimitDialog`는 open/onOpenChange로 수량 제한 안내를 표시한다. 옵션 저장에 따른 선택 키 치환과 onOptionsChange/onQuantityChange 분기는 CartPage에 유지한다.

`CheckoutFields.tsx`를 제거하고 사용처를 개별 컴포넌트로 연결했다. `CheckoutShipping`은 편집 여부·우편번호·주소·모달 상태, `CheckoutSavedAddress`는 기존 배송지 요약, `CheckoutShippingForm`은 직접 입력 구성을 담당한다. 그 안의 `CheckoutRecipientFields`는 이름·연락처, `CheckoutAddressFields`는 우편번호·주소·상세주소를 표시한다. 두 입력 모드는 `CheckoutShippingInput`으로 native input의 스타일·속성을 공유한다. `CheckoutDeliveryRequest`는 요청 선택·250자 직접 입력 상태, `CheckoutPayment`는 native radio 결제 수단과 PaymentMethod 타입을 소유한다. 배송 요청 선택은 공통 `Dropdown`을 사용하며 상태 소유 컴포넌트의 Client 경계에서 선택값과 직접 입력 조건을 처리한다. 폼 검증·쿠폰·동의 상태는 CheckoutContent에 유지한다. 완료 화면은 `CheckoutComplete`, 결제 안내문은 `CheckoutPaymentNotice`로 분리했다. 추가 DOM 래퍼 없이 기존 section/form·간격·반응형 스타일을 유지한다.

재사용 검토: 주소 모달은 회원가입 RegistrationContent·마이페이지 MyPageAddresses와 같은 공용 `AddressSearchModal`을 이미 사용하므로 그대로 유지했다. Button·Checkbox·Typography·OrderRecommendations·SingleActionDialog도 재사용한다. RegistrationAddressFields는 회원가입 information/fieldErrors에 결합되어 있고 disabled 입력을 사용한다. 결제는 readOnly 우편번호와 수정 가능한 주소를 FormData에 포함하므로 직접 가져오지 않았다. 공용 FormField/TextInput의 boxed 입력은 21px 높이·16px 글꼴 등 별도 계약이 있어, 결제의 14px 입력·여백·포커스를 보존하는 feature 내부 input만 공통화했다. 실제 주소 검색 서비스는 미연결이며 모달의 미리보기 직접 입력 안내를 유지한다.

출처는 위 작업 트리의 cart/checkout 파일과 검토한 RegistrationAddressFields·AddressSearchModal·TextInput이다. Codex가 타입 검사·변경 TSX ESLint/Prettier·주문 합계 테스트 3개·Panda 생성·Next/Storybook production build를 확인했다. Edge headless 1600px/375px에서 직접 입력 필수 오류, 주소 모달 필수 오류/적용, 배송지 전환 후 주소와 요청사항 유지, 결제 수단 선택·동의·주문 완료와 추천 4개, 장바구니 옵션 저장/선택 유지/취소를 확인했다. 결제 직접 입력 화면을 두 너비에서 시각 확인했다. 외부 주소 검색·실제 결제 연동과 수량 제한 팝업의 브라우저 검증은 수행하지 않았다.

## 추천 상품과 가입 방법 구성 분리 (2026-10-20)

`OrderRecommendations`는 추천 목록과 이미지 선택을 유지하고 같은 폴더의 `OrderRecommendationItem`에 상품의 id/gender/name/price와 imageSrc를 전달한다. 항목은 상품 링크·140px 이미지·성별 기본값·두 줄 상품명·가격 표시를 소유한다. 기존 네 상품 순서, 가로 스크롤과 DOM 구조를 유지한다.

`SignupMethodStep`의 혜택은 benefits 배열을 같은 폴더의 `SignupBenefit`으로 렌더링한다. iconName/title/description을 전달하며 3열 배치·108px 최소 높이·모바일 전용 줄바꿈을 유지한다. 가입 버튼은 methodOrder의 kakao/naver/local 순서로 `SignupMethodButton`을 렌더링한다. 버튼은 methodConfig에 문구·아이콘·CSS 변수 색상을 모으고 method/onSelect를 받는다. 기존 methods 조회와 선택 콜백은 부모가 소유하고 fullWidth·primary·tall 계약을 유지한다.

출처는 위 컴포넌트들의 작업 트리 파일이다. Codex가 전체 타입 검사와 변경 TSX 5개의 ESLint·Prettier 검사를 통과한 것을 확인했다. 브라우저 시각·상호작용 검증은 수행하지 않았다.

## FAQ 컨트롤 분리 (2026-10-20)

`FaqControls`의 검색 영역은 같은 폴더의 `FaqSearch`, 카테고리 탐색은 `FaqCategoryNav`가 소유한다. 검색은 query/onQueryChange, 카테고리는 category/categories/onCategoryChange를 전달받는다. `FaqControls`의 기존 공개 props와 FaqPage의 상태 소유권은 유지한다. DOM 래퍼를 추가하지 않고 검색 폭 590px·모바일 100%, PC/MO 여백과 nav 접근성 이름, outline 필터를 그대로 이동했다.

출처는 위 세 작업 트리 파일이다. Codex가 타입 검사와 세 TSX 파일의 ESLint·Prettier 검사를 통과한 것을 확인했다. 브라우저 시각·상호작용 검증은 수행하지 않았다.

## features 재사용 개선 적용 (2026-10-20)

- features의 동일한 Typography web/mo 리터럴 102곳을 variant 하나로 통합했다. 플랫폼 값이 다른 제목, 동적 값과 기존 variant의 타입 스케일은 유지한다.
- CartContent와 CartItemRow는 장바구니 feature 내부의 표현 구성이다. OrderActionBar는 장바구니와 결제가 공유하는 children 슬롯이며, PC static/MO fixed, 하단 패딩 32px와 가로 패딩 16px, 모바일 상단 테두리를 보존한다. 결제 버튼은 기존 form 안에 남아 native submit을 사용한다.
- 공지는 공용 Accordion의 단일 펼침과 indicator=null을 사용한다. PC 첫 항목 열림/MO 모두 닫힘, 59px/55px 트리거 높이와 본문 간격을 유지한다. 설치된 Base UI 1.8.0 Accordion은 방향키 로빙 포커스를 지원하지 않으므로 Tab/Shift+Tab과 Enter로 검증한다.
- 쿠폰은 공용 Collapsible의 triggerRender로 기존 Button link/sm을 합성한다. 기본 trigger 스타일과 사용자 render의 스타일은 중복 적용하지 않는다. 선택 상태는 팝업이 소유하며 펼침을 닫아도 유지하고, 패널 상단 16px 간격을 유지한다.
- 약관 시행일은 Popover.Portal/Positioner/Popup을 사용한다. 포털에 platform 클래스를 전달하며 트리거 왼쪽 정렬·8px 간격, Radio 선택 후 닫기, Escape·외부 클릭과 포커스 복귀를 지원한다. 약관 본문은 Grid gap=normal로 기본 8px gap을 추가하지 않는다.
- SupportTabs의 scrollable variant는 기존 Button을 render로 합성해 마일리지 탭의 가로 스크롤·높이·선택 밑줄·글꼴을 유지한다. 기본 variant는 기존 32px 높이와 균등 너비를 유지한다. 방향키는 포커스를 옮기고 Enter가 선택을 확정한다.
- 상품 고객센터의 contactDetails div는 Stack gap=2로 이전했다. 리뷰 정렬 Select는 && 범위에서 기본 border/bg/p/minH를 명시적으로 재정의해 클래스 나열 순서 의존을 없앴다. native select와 결제 radio는 유지한다.

검증 출처는 각 작업 트리 소스와 src/stories의 공용 컴포넌트·장바구니·결제·고객센터 사례다. 2026-10-20 Codex가 Panda 생성, typecheck, Next production build, Storybook production build, 임시 산출물 제외 전체 lint(`npm run lint -- --ignore-pattern ".tmp*/**" --max-warnings 0`), diff 공백 검사와 OKF staged/working-tree 매핑을 확인했다. 일반 `npm run lint`는 기존 .tmp-storybook* 빌드 산출물까지 포함해 실패하므로 이 실행에서는 임시 디렉터리를 명시적으로 제외했다. 브라우저에서 1600px/375px 장바구니 선택·관심상품·주문 비활성화, 공지 단일 펼침/Tab 포커스/59px·55px 높이, 약관 Escape/포커스 복귀/날짜 선택/외부 클릭 닫기, 쿠폰 48,000원 할인 후 432,000원 결제 표시, PC/MO 데모 주문 완료, 마일리지 선택과 공용 탭 방향키+Enter를 확인했다. 리뷰 정렬의 computed height 20px/padding 0/border 0/투명 배경과 정렬 값 변경, 기본 탭 32px, 하단 액션 PC static/padding 0 및 MO fixed/padding 16px 16px 32px도 확인했다. 모바일 장바구니 화면을 시각 확인했다. 전체 화면 픽셀 비교나 외부 결제/API 연동 검증을 수행한 것은 아니다.

## 로그인·계정 찾기 첨부 디자인 반영 (2026-10-19)

2026-10-19 재첨부한 32768×1716 이미지의 로그인 기본·오류·도움말, 아이디/비밀번호 찾기 기본·오류·코드 입력·결과, 비밀번호 재설정 기본·오류·완료를 기존 구현과 대조했다. 이미지의 다른 가입/잠금 해제 영역은 이번 변경 범위에 포함하지 않는다.

- LoginForm의 아이디 저장 옆에 기능 내부 RememberIdHelp를 추가했다. Base UI Popover의 hover·클릭·키보드 접근·Escape·포커스 복원을 사용하며 제목·설명·화살표·192px 너비와 흰색 그림자를 Panda CSS로 표현한다. 새 공용 컴포넌트는 추가하지 않는다.
- FindAccountContent의 휴대폰 번호 라벨을 시안에 맞춰 띄어쓰고 인증번호를 필수 필드로 표시한다. 기존 500px 중앙 폭과 PC 600px 최소 높이·모바일 뷰포트 높이는 유지한다. 예시 코드 성공 후 기존 결과 팝업을 표시한다.
- PasswordResetContent의 36px PC 제목을 공통 AccountFormHeader의 28px PC/22px 모바일 계정 제목으로 맞췄다. PC에 적용되던 뷰포트 최소 높이를 제거하고 하단 124px 여백을 적용해 본문 뒤에 푸터가 이어지도록 한다. 모바일 뷰포트 최소 높이는 유지한다. 입력은 ‘새로운 비밀번호’·‘비밀번호 확인’, placeholder는 ‘비밀번호를 입력해 주세요’·‘비밀번호를 한 번 더 입력해 주세요’로 맞추고 FormField.required를 사용한다. 버튼은 공통 primary/tall 기본값으로 불필요한 강제 변수 덮어쓰기를 제거한다.

작업 트리 출처: `src/components/features/login/RememberIdHelp.tsx`, `src/components/features/login/LoginForm.tsx`, `src/components/features/find-account/FindAccountContent.tsx`, `src/components/features/find-account/FindAccountPage.tsx`, `src/components/features/find-account/PasswordResetContent.tsx`, `src/components/features/find-account/PasswordResetField.tsx`와 관련 login/find-account·FormStateAudit 계정 스토리. 실제 인증·SMS·계정 조회는 데모 범위다.

검증: 전체 타입 검사, 변경 파일 ESLint·Prettier, Panda 생성, Next production build, Storybook build 및 `okf:check`를 통과했다. 브라우저 Storybook에서 PC/MO 도움말 닫기·포커스 복원, 잘못된 코드와 예시 코드의 결과 팝업, 결과에서 재설정 이동, PC/MO 필수 오류와 완료 후 로그인 이동을 확인했다. 전체 `npm run lint`는 기존 `.tmp-storybook-ia-routes` 등 임시 빌드 산출물을 검사해 실패했으며 해당 폴더를 삭제하거나 설정을 바꾸지 않았다. Next build의 첫 실행은 다른 빌드의 실행 잠금으로 종료되었고, 잠금 해제 후 재실행은 통과했다.

## 고객센터 첨부 시안 디자인 반영 (2026-10-19)

사용자가 제공한 고객센터 합성 스크린샷을 화면별로 확대해 현재 구현과 비교했다. 임시 이미지 경로는 저장소의 영구 출처로 취급하지 않는다. 메인 FAQ는 목록 대신 제목·PC 구분선·안내문·바로가기 버튼으로 구성하며, 연락처에는 전화 아이콘, 운영시간에는 시계 아이콘을 사용한다. 메인의 평일·일반 유선상담 표기는 시안의 10:00~17:00을 반영했다.

FAQ 카테고리는 FilterTabs의 새 `outline` variant를 사용한다. 미선택은 흰 배경·회색 테두리·회색 글자, 선택은 검은 배경·흰 글자로 표시한다. 기존 단일 선택·키보드·모바일 가로 스크롤 계약을 유지한다. 검색과 카테고리에 따른 더보기 분모는 필터 결과의 실제 페이지 수로 계산한다.

PageActionButton의 `width`는 기본 500px, `compact` 180px, `narrow` 160px이며 compact/narrow는 모바일에서 본문 전체 너비다. 고객센터 메인·문의하기는 compact, FAQ·공지 더보기는 narrow를 사용한다. 너비는 컴포넌트 내부 Panda JSX에서 생성해 호출자의 임의 객체 속성이 CSS 추출에서 누락되지 않도록 한다.

문의등록은 기존 FormField boxed와 Dropdown으로 필드 안쪽 라벨을 구성하고 모바일에서는 분류를 한 열로 배치한다. 제목·내용 오류와 문자 수 표시를 유지하고 취소는 ConfirmDialog로 표시한다. InquiryAttachments는 기능 내부 표현·입력 컴포넌트로, 선택 파일 목록·삭제·최대 5개·파일당 10MB·JPG/JPEG/PNG 확장자 검사를 제공한다. 실제 업로드나 문의 저장 API는 추가하지 않았으며 기존 등록 후 목록 이동을 유지한다.

팀/단체복의 ONLINE/OFFLINE STORE는 PC 두 열·동일 높이 카드, 모바일 한 열이며 문의 버튼은 온라인 카드의 운영시간 아래에 둔다. 배송·세탁 안내와 팀/단체복의 제목 아래 추가 구분선은 제거한다. 배송·세탁 본문과 매장 찾기 구현은 유지한다.

정적 Storybook에서 Edge headless 1600px·375px로 메인 버튼 180px/343px, 가로 넘침 없음, FAQ 선택 색상·필터·검색, 문의 오류·수정 후 해제, 파일 추가·삭제·개수/용량 오류와 취소 모달의 입력 유지, 팀/단체복 배치를 확인했다. 타입 검사·변경 TSX ESLint/Prettier·Panda 생성·Next.js/Storybook 빌드가 통과했다. 새 outline PC/MO·하단 버튼 너비·문의등록 PC 스토리를 기존 `src/stories/`에 추가했다.

## 헤더 input과 검색 패널 확정 디자인 (2026-10-19)

HeaderSearch의 PC 검색은 178×36px 네이티브 input(TextInput)과 돋보기 submit으로 구성한다. SiteHeader가 검색 열림·입력값·오류를 소유하며 HeaderTools·SiteHeaderContainer를 통해 전달한다. 입력 포커스/클릭은 패널을 열고 Enter는 연결된 site-search-form을 제출한다. ArrowDown은 검색어 목록의 첫 버튼에 진입한다. 검색 패널의 오른쪽 끝은 헤더 장바구니 아이콘 영역(data-search-panel-anchor)의 오른쪽 끝에 맞춘다. useLayoutEffect에서 헤더 프레임과 장바구니 영역의 실제 좌표 차이를 CSS 변수로 전달하고 ResizeObserver·resize로 화면 크기 및 로그인 도구 너비 변경에 대응한다. 왼쪽 화면 여백 24px도 확보한다. 기본 너비 1020px, 자동완성 시 540px이며 화면 너비와 높이에 제한된다. 바깥 클릭/포커스·Escape로 닫고 패널에서 닫을 때 헤더 input으로 포커스를 돌린다. 메가 메뉴와 검색 패널은 동시에 열리지 않는다.

모바일은 Base UI Dialog 전체 화면·스크롤·초기 입력 포커스를 사용한다. 닫기 행, 왼쪽 돋보기 입력, 최근 검색어, 추천 태그, 2열 인기 검색어 순서다. 자동완성은 PC 최대 9개·모바일 최대 3개와 파란 일치 문구를 표시하며 모바일은 기존 검색 섹션도 유지한다. 최근 검색어의 저장/개별 삭제/전체 삭제와 /search?q=…&scope=전체 이동을 유지한다. 데이터는 검색 API와 연결되지 않은 목 데이터다. 빈 검색 제출은 입력 요청 오류를 표시하며, 외부 error/onErrorChange 계약과 Invalid/MobileInvalid 스토리로 시안의 금칙어 오류 표시를 제공한다. 금칙어 목록이나 판정 정책을 새로 만들지 않았다. 기존 Button의 headerSearch variant는 호환성을 위해 남아 있으나 SiteHeader는 사용하지 않는다.

추천 검색어는 Button의 `chip` variant를 사용하는 검색 이동 버튼이다. 칩은 size 옵션이 없으며 높이 36px, 패딩 9px 14px, body4 14px medium을 사용한다. 키워드별 onSearch 동작은 상위가 소유한다.

검증: Panda 생성·전체 TypeScript·변경 TSX ESLint/Prettier와 Next/Storybook production build 통과. 브라우저에서 PC input 입력·자동완성 및 Enter의 실제 검색 결과 이동, 375px 모바일 자동완성 배치와 빈 검색 오류를 확인했다. 장바구니 기준 정렬 수정은 브라우저에서 기본 1020px·자동완성 540px 패널과 장바구니 영역의 오른쪽 좌표 차이 0px로 확인했으며 Panda·타입·변경 ESLint/Prettier를 확인했다. Storybook에는 PC/모바일 기본·자동완성·오류 6개 상태를 제공한다. 출처는 아래 working_tree_sources의 검색·헤더 구현과 스토리이며 첨부 시안은 사용자 제공 디자인이다.

## plain 버튼 내부 정렬과 자동완성 검색어 (2026-10-21)

공통 Button의 `plain`은 내부 내용을 왼쪽 정렬해 호출자가 별도 정렬 스타일을 넣지 않아도 된다. SearchOverlay의 자동완성은 이 `plain` variant를 사용한다. `ul`/`li` 구조, 검색 동작, 일치 문자열의 파란 `mark` 하이라이트와 body3 medium 타이포그래피를 유지한다. Button과 SearchOverlay 구현은 frontmatter의 작업 트리 출처에 포함한다.

검증: 변경 파일 ESLint·Prettier, 타입 검사, Panda 생성, OKF 검사를 수행한다. 브라우저 시각 검증은 수행하지 않았다.

## 404 안내 화면 (2026-10-19)

본문 main은 Stack gap="8"로 세로 배치하며 아이콘·안내문·홈 버튼 사이를 각각 32px로 유지한다. 자식 Box의 중복 mt="8"은 제거했다. 이번 간격 정리는 변경 파일 ESLint·Prettier와 기존 PC/MO 스토리의 실제 32px 간격으로 확인했다.

`src/components/features/not-found/NotFoundPage.tsx`는 중앙 정렬한 Font Awesome `faTriangleExclamation`(48px), 한국어 제목·두 줄 설명과 홈 링크로 구성한다. 공통 Icon·Typography·ButtonLink를 재사용하고 PC 버튼 너비는 180px, 모바일은 좌우 16px 여백 안에서 전체 너비·48px 높이를 사용한다. 모바일 본문 최소 높이는 화면 높이에서 헤더 높이를 빼서 푸터가 첫 화면 아래에 오도록 한다. Storybook `PAGES/NotFound`의 Default/Mobile에서 앱 레이아웃과 함께 확인한다.

첨부된 404 이미지가 이번 작업의 시각적 출처다. Figma 노드 `577:11405`는 연결 재인증 오류로 원본 수치·레이어를 조회하지 못했으므로 Figma 대조 완료로 기록하지 않는다. 아이콘은 Font Awesome을 우선 사용하고 대응 아이콘이 없을 때 export할 파일명과 저장 폴더를 안내한다.

Panda 생성·타입 검사·변경 TSX ESLint/Prettier·Next/Storybook 빌드가 통과했다. 브라우저에서 PC 화면과 모바일 375px 스토리를 확인했고 모바일 버튼 343×48px·홈 링크 `/`·Font Awesome SVG 48×48px를 확인했다. 기존 공통 헤더의 프로모션 배너 등 첨부 이미지와 다른 영역은 이번 수정 범위 밖이다.

## 모바일 Storybook 여백 공통 기준 (2026-10-19)

모바일 이름·플랫폼·375px viewport를 지정한 스토리 108개에 layout fullscreen을 명시했다. 고정 모바일 너비를 사용하는 래퍼 13곳에는 maxWidth 100%를 적용해 스크롤바를 포함한 가용 너비를 넘지 않게 한다. 페이지 내부의 디자인 여백과 PC 스토리 설정은 유지한다. 출처는 src/stories/ 아래 모바일 스토리와 features/forms/form-state-audit/shared.tsx다.

## Checkbox 오류 테두리 간격 (2026-10-19)

Checkbox의 aria-invalid 오류 outline은 offset -2px로 16px 아이콘 안쪽에 겹쳐 표시한다. 기존 +2px 외곽 간격을 없애며 일반 키보드 포커스의 offset +2px는 유지한다. Checkbox.stories.tsx의 Error·ErrorChecked에서 미선택·선택 오류 상태를 확인할 수 있다. 출처: src/components/common/atoms/Checkbox/Checkbox.tsx, src/stories/components/common/atoms/Checkbox/Checkbox.stories.tsx.

## 공통 Checkbox 라벨 간격 (2026-10-27)

단일 Checkbox는 일반형과 filter형 모두 컨트롤과 라벨 사이에 gap 2를 사용한다. filter 전용 색상·컨트롤 크기·비활성 스타일은 유지하며 그룹 Checkbox의 간격은 변경하지 않는다.

기존 CartSelectionBar·CheckoutDiscountSummary의 중복 `gap: 2` 지정은 제거했다. LoginForm은 남은 flex 축소 방지 설정만 유지한다.

## 휴대폰 인증 Storybook 모바일 여백 (2026-10-19)

PhoneVerificationPage.stories.tsx는 페이지 단위 미리보기에 fullscreen을 지정한다. 전역 padded의 외곽 여백을 제거하고 모바일 래퍼는 width 100%, maxWidth 375px로 가용 너비에 맞춘다. 고정 375px와 세로 스크롤바가 겹쳐 발생하던 가로 넘침을 방지한다.

## 페이지 하단 공통 액션 (2026-10-19)

PageActionButton은 최대 500px 중앙 정렬 영역과 fullWidth Button/ButtonLink를 조합한다. children·href 또는 onClick·primary/secondary·short/tall·선택적 current/total counter를 받고, containerProps는 기존 mt/pt/_mobile 차이를 보존한다. 기본값은 secondary/short와 상단 padding 36px이다. SupportPage의 FAQs 링크는 기존 tall·margin·모바일 maxW none을, InquiryPage는 primary/short를, FAQ/공지 더보기는 short·모바일 상단 24px와 기존 페이지 계산/표시 조건을 유지한다. LoadMoreButton의 남은 항목 수 API는 유지하며 페이지 카운터도 지원한다. 아래 더보기 버튼 공통화 기록을 참고한다.

## 더보기 버튼 공통화 (2026-10-20)

LoadMoreButton은 기존 `remaining` 남은 항목 수·화살표 표기를 유지하고 상호 배타적인 `counter: { current, total }` 페이지 표기를 지원한다. labelProps/counterProps는 기존 Typography의 PC/MO variant와 라벨 weight를 보존한다. LoadMoreButtonContent는 버튼과 링크의 표시를 공유한다. PageActionButton은 counter가 있는 버튼에 LoadMoreButton을 조합하고 링크에는 공통 content를 사용한다. 너비·상단 간격은 PageActionButton이 소유한다. FAQ·공지는 기존 PageActionButton 호출로 공통 버튼을 사용하고 쿠폰·리뷰는 직접 사용한다. 각 화면의 기존 배치와 리뷰의 mt=24px는 유지한다.

출처: working_tree_sources의 LoadMoreButton·PageActionButton·CouponManager·MyPageReviewLoadMore와 LoadMoreButton 스토리. 스토리는 기존 remaining과 새 PageCounter·MyPageCounter 표시를 제공한다. 검증: 전체 타입 검사, 변경 TSX ESLint/Prettier, Panda 생성과 Storybook production build를 통과했다. 브라우저 계산 스타일과 PC/MO 화면 비교는 수행하지 않았다.

## Secondary 버튼 자식 텍스트의 상태색 (2026-10-19)

Button variant secondary의 hover/focus-visible/active에서는 프레임 안 자식의 color가 프레임 색을 상속한다. ButtonLink도 같은 Button 구현을 사용한다. 기본 상태의 Typography tertiary tone은 유지하고 disabled/data-disabled 버튼은 상태색 상속에서 제외한다. PageActionButton에는 별도 상태색 스타일이 없으며 기본 Typography 조합만 사용한다.

검증: Panda 생성·타입 검사·변경 파일 ESLint/Prettier·Next.js/Storybook production build를 통과했다. Edge headless에서 FAQ/공지 PC/MO 4건의 기본 회색·hover/focus 흰색·40px 프레임·상단 36/24px·500px 폭·더보기 완료, Support/문의 PC/MO 링크 4건의 href와 48/40px 높이, 일반 secondary 버튼/링크/disabled 스토리 3건의 hover/focus/active 상속·비활성 유지 등 총 11건을 확인했다. PageActionButton 4개 및 Button 3개 스토리를 보강했다. Storybook 빌드는 기존 의존성 use-client·청크 크기·플러그인 시간 경고를 포함해 성공했다.

## FAQ 목록 표현 영역 분리 (2026-10-19)

FaqList의 질문 제목·답변 본문·검색 결과 없음 표시를 같은 organism 폴더의 FaqQuestion·FaqAnswer·FaqEmptyState로 분리했다. FaqList의 외부 props와 FaqListEntry/FaqListProps export, Accordion의 단일 펼침 제어와 onToggle 연결은 유지한다. 추가 DOM 래퍼 없이 기존 태그·Panda 값·PC/MO Typography·ReactNode 답변을 보존한다.

검증: Panda 생성·전체 타입 검사·변경 파일 ESLint/Prettier를 통과했다. Edge headless에서 기존 Default/Mobile 열기·닫기, Empty 표시와 버튼 부재, ControlledDisclosure의 Enter·클릭·Space 및 aria-expanded/aria-controls 연결 play를 확인했다. production build는 재실행하지 않았다.

## FAQ 탭·질문 타이포그래피 (2026-10-22)

FilterTabs의 `default`, `plain`, `fill`, `outline` 라벨은 웹·모바일 모두 CTA2이며 탭 높이는 기존처럼 37px이다. 디자인 시스템 `line`만 웹 42px·모바일 32px과 BodyKr3 16px을 사용하며 밑줄 규격은 [공통 line 디자인 시스템](#공통-filtertabs-line-디자인-시스템-규격-2026-10-26)을 따른다. 기존 variant별 배경·선택색·테두리·패딩 동작은 유지한다. FAQ 카테고리 탭은 fill variant를 사용한다. FAQ 아코디언 질문은 body3 medium, 답변은 body4로 표시한다. 질문 트리거의 텍스트·Q 라벨 간격은 16px이며 검색·카테고리·목록 간격은 각 FAQ 컴포넌트에 둔다. FAQ 질문 트리거는 PC 최소 높이 74px·상하 패딩 24px, 모바일 최소 높이 58px·상하 패딩 16px이다. FAQ root class는 전용 indicator 크기를 설정한다. 공지 목록은 링크 행으로 상세 페이지에 이동하며 화면별 높이·패딩·구분선은 [공지사항 페이지 이동](#공지사항-페이지-이동-2026-10-22)을 따른다.

## 런클럽 필터 버튼 크기 지정 (2026-10-19)

RunClubFilters의 유형 버튼에 size short를 명시했다. PC는 40px 프레임과 CTA2를 사용하고 모바일은 기존 전용 32px 높이 override·레이블 전환·aria-pressed 및 onFilterChange를 유지한다. 전체 타입 검사·변경 파일 ESLint/Prettier를 통과했다. Edge headless PC/MO에서 프레임 높이와 로드 러닝 선택 후 aria-pressed 갱신을 확인했다.

## 러닝 프로필 중복 데이터 제거 (2026-10-19)

Mockup/running-profile/running-profile.data.ts로 이미 분리한 profileQuestions를 features/mypage/mypage.data.ts에서도 제거했다. 현재 페이지와 전용 스토리는 목업 데이터만 import하므로 공용 마이페이지 데이터에는 메뉴·링크만 남는다. 전체 타입 검사·변경 파일 ESLint/Prettier와 참조 검색을 확인했다.

## 단일 확인 모달 추가 적용 (2026-10-19)

PasswordResetCompleteModal·MyPageReviewDialog·RunClubApplicationNotice·PreviousTermsPicker의 수동 footer를 SingleActionDialog로 교체했다. 기본 short/fullWidth와 actionCount 1 패딩을 사용하며 리뷰는 confirmLabel 저장·onSave, 비밀번호 완료는 onConfirm, 런클럽은 onOpenChange(false), 이전 약관은 onSelect를 연결한다. 기존 외부 props·필드 검증·날짜 상태와 모바일 시트의 footer 숨김/휠 선택·popupClassName 스타일은 유지한다. PreviousTermsPicker의 기존 선택기 전용 본문 패딩 override도 유지한다.

검증: 전체 타입 검사·변경 파일 ESLint/Prettier 통과. Edge headless에서 비밀번호 완료 PC/MO 패딩·확인 크기 2건, 이전 약관 PC/MO 선택 play 2개, 리뷰 PC/MO 오류→입력→저장 play 2개, 런클럽 PC/MO 안내 열기→확인 닫기 2건을 확인했다. production build는 재실행하지 않았다.

## 계정 잠금 안내의 SingleActionDialog 적용 (2026-10-19)

AccountLockedContent의 수동 primary 확인 footer를 SingleActionDialog로 교체했다. 공통 short/fullWidth 확인 버튼과 actionCount 1의 PC 본문 패딩 24px 24px 16px·MO 24px 16px 16px 16px를 사용한다. 제목·본문·모바일 줄바꿈·onClose/onConfirm 외부 API와 AccountLockedPage의 로그인/인증 화면 이동은 유지한다.

검증: 전체 타입 검사·변경 파일 ESLint/Prettier를 통과했다. 기존 Storybook PC/MO의 본문 패딩·확인 버튼 14px와 확인→인증 화면·헤더 닫기/Escape→로그인 이동 play 3개를 Edge headless에서 확인했다. production build는 재실행하지 않았다.

## EXPLORE 상세 화면 목업 분리 (2026-10-19)

ExploreDetailPage와 해당 화면에서만 사용하는 exploreContent.ts를 src/shared/Mockup/explore로 함께 옮겼다. 이전 허브 이동에서 제외했던 상세 구현도 이제 같은 목업 폴더에 위치한다. 화면·준비 중 상태·콘텐츠 데이터·버튼의 기존 미커밋 수정은 유지하고 import만 새 경로로 연결한다.

검증: 이동 전후 import 치환·포맷 정규화 후 내용 일치와 src의 이전 구현·데이터 경로 참조 부재를 확인했다. Panda 생성·전체 타입 검사·변경 파일 ESLint/Prettier를 통과했다. production build와 브라우저 화면 검증은 재실행하지 않았다.

## 런칭 캘린더 목업 분리 (2026-10-19)

LaunchCalendarPage 전용 구현을 src/shared/Mockup/launch-calendar/LaunchCalendarPage.tsx로 이동했다. 내부 LaunchCard·런칭 데이터·톤 타입·Panda 스타일·성인/키즈 선택·History/Now/Coming 상태와 필터·현재 출시 상품·상품 상세 링크를 유지한다. 전용 외부 파일이나 스토리는 없다. 공유 Button·Typography·Panda 레이아웃은 기존 위치에서 재사용한다.

검증: Prettier 포맷을 정규화해 이동 전후 페이지 내용 보존과 이전 경로 참조 제거를 확인했다. 변경 파일 ESLint/Prettier·전체 타입 검사·Panda 생성·Next production build와 앱 라우트 검사 2개를 통과했다. 브라우저 화면 비교는 재실행하지 않았다.

## 휴대폰 인증의 알뜰폰 사업자 전용 팝업 (2026-10-19)

PhoneVerificationDetailDialog는 open/onOpenChange만 받아 알뜰폰 사업자 제목과 통신망별 목록을 고정 표시한다. 문자열 detail 분기와 자체 footer를 제거하고 SingleActionDialog의 기본 short/fullWidth 확인 버튼·단일 액션 패딩을 사용한다. 확인은 onOpenChange(false)를 호출한다. PhoneVerificationContent에서 detail이 알뜰폰 사업자일 때 이 전용 팝업을 연결하고 다른 약관의 기존 제목 전용 ModalDialog 동작은 유지한다. Content/Page의 외부 detail/onDetail API는 바꾸지 않는다.

검증: 전체 타입 검사·변경 파일 ESLint/Prettier와 Edge headless에서 알뜰폰 3개 통신망 표시·확인/헤더 닫기/Escape·단일 액션 패딩/14px 확인 버튼, 기존 약관 팝업 4개의 열기·닫기를 확인했다. production build는 재실행하지 않았다.

## 매장 찾기 디자인 반영 후 정식 경로 복귀 (2026-10-19)

디자인이 반영된 매장 찾기 페이지와 데이터는 src/components/features/store-finder에 두고, StoreResults는 src/components/common/organisms/StoreFinder에 둔다. 페이지와 데이터는 정식 organism 경로의 StoreResults와 타입을 참조한다. 서울·인천·경기 탭, 매장 정보와 지도 펼침 UI를 사용하며 CustomerCenterLayout의 제목 영역·SupportTabs를 재사용한다. Mockup/store-finder 폴더는 제거했다.

병합 후 남은 `src/shared/Mockup/store-finder/StoreFinderPage.tsx` 중복 파일을 제거하고 고객센터 Storybook도 실제 `/support/store`와 같은 feature 페이지를 사용하도록 맞췄다. `store.data.ts` 타입 참조는 정식 `StoreResults` 경로를 사용한다.

이번 정리는 디자인이 반영된 구현을 정식 경로로 복귀시키고 라우트·스토리 참조를 갱신하는 변경이다.

## running-hub 목업 분리 (2026-10-19)

RunningExperiencePage와 stories/RunningExperienceRouteStory helper를 src/shared/Mockup/running-hub로 옮겼다. 7개 kind의 화면·상태·Panda 스타일·기존 버튼 수정은 유지하며 내부 helper와 앱 진입점 import만 갱신한다. helper는 *.stories.tsx가 아니며 새로운 Storybook 분류나 스토리는 추가하지 않았다.

검증: 이동 전 내용과 import 치환·포맷 정규화 후 내용이 동일함을 비교했다. src의 기존 features/running-hub 참조가 없고 Panda 생성·전체 타입 검사·관련 파일 ESLint/Prettier를 통과했다. production build와 브라우저 화면 검증은 재실행하지 않았다.

## EXPLORE 허브 목업 분리 (2026-10-19)

ExploreHubPage의 전용 구현은 src/shared/Mockup/explore/ExploreHubPage.tsx로 이동했다. 페이지 내부 groups 데이터·Panda 스타일·배너·카테고리 링크를 그대로 유지하며 ContentLayout·ButtonLink·Typography 등 실제 공용 UI는 기존 위치에서 재사용한다. 전용 외부 컴포넌트·데이터·스토리는 없다. 별도 상세 화면 ExploreDetailPage와 상세 데이터 exploreContent.ts는 이번 이동 대상이 아니다.

검증: 이동 전후 페이지 내용이 줄바꿈을 제외하고 일치하며 이전 경로 import가 남지 않았음을 확인했다. 변경 파일 ESLint/Prettier·전체 타입 검사·Panda 생성·Next production build와 앱 라우트 검사 2개를 통과했다. 브라우저 화면 비교는 재실행하지 않았다.

## ProductDetailSections 목업 분리 (2026-10-19)

상품 상세 섹션 목업 12개 파일을 `src/shared/Mockup/product-detail-sections/`로 옮기고 내부 import를 새 경로로 갱신했다. 구현 외부 참조는 전용 Storybook뿐이며 실제 상품 상세 feature로 적용 범위를 넓히지 않았다. 전용 스토리는 `src/stories/features/Mockup/product-detail-sections/`로 이동해 `Mockup/ProductDetailSections`로 분류한다. 기존 default·without-size-guide·mobile 시나리오와 이동 전 미커밋 수정 내용은 유지한다.

검증: 이동 전 파일 12개와 import 경로 치환·포맷 정규화 후 내용이 동일함을 비교했다. 기존 경로 참조가 src에 없고 Panda 생성·전체 타입 검사·이동 파일 ESLint/Prettier가 통과했다. Edge headless에서 기본·사이즈 가이드 제외·모바일 3개 스토리의 렌더링과 리뷰 섹션 이동, 콘솔 pageerror 부재를 확인했다. production build는 재실행하지 않았다.

## 마이페이지 리뷰 분리와 미사용 목업 제거 (2026-10-19)

실제 /mypage/reviews는 MyPageStatusPage가 MyPageReviews를 렌더링한다. organisms/MyPage/ReviewManager는 실제 화면의 import·재수출·호출이 없고 단독 Storybook만 참조하므로 삭제했다. 전용 ReviewEditor·ReviewList·ReviewListToolbar·ReviewStatusTabs·ReviewManager.types와 ReviewManager 스토리도 다른 사용처가 없어 함께 제거했다. 공용 RatingStars·Pagination·첨부 컴포넌트와 실제 MyPageReviewDialog는 삭제 대상이 아니다.

MyPageReviews는 탭·정렬·표시 건수·편집값·검증·작성 리뷰 저장 상태와 이벤트를 소유한다. features/mypage/reviews의 MyPageReviewsContent는 탭·빈 상태·목록·더보기를 배치하며 MyPageReviewTabs, MyPageReviewToolbar, MyPageReviewList, MyPageReviewItem, MyPageReviewLoadMore가 각 화면 영역을 담당한다. reviews.types는 탭·작성 리뷰·목록 항목 타입을 공유한다. MyPageReviewDialog는 기존 컴포넌트를 재사용하고 상태는 페이지에 유지한다. 새 DOM 래퍼·client 경계를 추가하지 않았으며 기존 텍스트·버튼 크기·간격·목록 키·선택/정렬·작성값·닫기 초기화를 보존한다.

검증: 전체 타입·변경 파일 ESLint/Prettier·Panda·Next/Storybook production build를 통과했다. 기존 페이지 소스를 별도로 읽어 웹/모바일 × 초기 건수 0/1/62의 6개 SSR 마크업을 비교했고 React 생성 ID를 정규화한 DOM이 일치했다. Edge/Playwright는 실제 production /mypage/reviews를 PC 1280px·모바일 UA/375px로 열어 더보기 10→20개, 탭 복귀 10개, 필수 별점/본문 오류, 작성 후 목록 3개, 수정 팝업 기존 값, 별점·본문 저장, 오래된 순 정렬, 닫기 초기화와 브라우저 오류 부재를 확인했다. 제거 대상은 소스·테스트에 참조가 없고 기존 화면/폼 상태 스토리는 유지한다.

## ReviewManager 역할별 구성 분리 (2026-10-19)

이 절은 삭제 전 작업 이력이다. 현재 실제 화면에는 사용되지 않는 목업으로 확인되어 위의 미사용 제거 작업에서 구현·전용 부품·스토리를 삭제했다.

ReviewManager는 상태·페이지·편집값·검증·초기화를 소유하고, 같은 organism 폴더의 ReviewStatusTabs(상태 탭), ReviewListToolbar(정렬·건수), ReviewList(빈 상태·상품 행), ReviewEditor(별점·본문·첨부·액션)를 값과 콜백으로 조합한다. ReviewManager.types는 탭·구매 항목 타입만 공유한다. 새 DOM 래퍼나 client 경계를 추가하지 않고 기존 버튼 크기·필드 ID·접근성 연결·스타일·파일 5개/10MB 제한을 유지한다. 정렬 select의 기존 표시 전용 동작도 유지한다.

검증: Panda 생성·타입 검사·변경 파일 ESLint/Prettier를 통과했다. Edge headless에서 기존 PC/MO WriteReview play 2개(오류→별점/본문 입력→완료), 페이지 이동·탭 전환 시 1페이지 복귀·첨부 5개 제한·취소 거절/수락을 확인했다. production build는 재실행하지 않았다.

## SHOE FINDER 목업 분리 (2026-10-19)

디자인 미확정 SHOE FINDER 구현은 src/shared/Mockup/shoe-finder/ShoeFinderPage.tsx로 이동했다. 기존 파일의 활동·쿠셔닝 선택 데이터, 상태, Panda 스타일과 추천 상품 쿼리 연결을 그대로 옮겼으며 전용 외부 컴포넌트·데이터·스토리는 없다. 기존 short 버튼 크기와 클라이언트 경계를 유지한다. 공유 ContentLayout·Button·Typography는 기존 위치에서 재사용한다. 홈의 HomeShoeFinderSection과 /running/shoe-finder의 RunningExperiencePage는 별도 구현이므로 이번 이동 대상이 아니다.

검증: 변경 파일 ESLint/Prettier·전체 타입 검사·Panda 생성·Next production build와 기존 URL 목록의 앱 라우트 검사 2개를 통과했다. 이전 ShoeFinderPage import가 소스에 남지 않았음을 확인했다. 브라우저 화면 비교는 재실행하지 않았다.

## 별점 표시·선택의 RatingStars 통합 (2026-10-19)

별점 공개 컴포넌트는 RatingStars로 통일한다. onValueChange가 없으면 기존 표시 모드(기본 16px, 0~5점 반별점 반올림, role img)를 유지한다. ariaLabel·정수 value·onValueChange를 주면 선택 모드이며 0은 미응답, 1~5는 단일 선택이다. 선택 타입 RatingValue와 RatingStarsSelectionProps를 같은 모듈에서 제공한다. 선택 모드는 내부 client 부품 RatingStarsControl이 기존 Base UI RadioGroup/Radio로 클릭·방향키·disabled·name·FormField 오류/설명 연결을 담당한다. 표시 모듈 자체에 use client 경계를 추가하지 않았다.

선택 별은 문자열 ★와 일반 CTA Button 대신 RatingStars와 같은 Icon·Font Awesome 채움/빈 별을 사용한다. 기본 아이콘 크기는 24px, 각 선택 버튼의 최소 크기는 34px이며 네이티브 button을 렌더링한다. 리뷰 작성 팝업·ReviewManager·폼 상태 스토리·회귀 검사의 RatingInput 참조와 RatingValue 타입 경로를 교체하고 기존 RatingInput 파일을 삭제했다. 마이페이지 리뷰 작성값·목록 상태와 기존 표시 호출부 API는 유지한다. 선택 스토리는 Atoms/RatingStars/Selection에 모으고 기존 표시 스토리와 반별점 예제도 유지한다.

검증: 타입 검사·변경 소스 ESLint/Prettier·폼 회귀 33개·Panda 생성·Next 및 Storybook production build를 통과했다. 정적 Storybook과 Edge/Playwright에서 1280px·375px의 미응답·클릭 3점·채운 Icon 개수·좌우 방향키 선택과 포커스, disabled 변경 차단 및 기존 4.5점 표시를 확인했다. 소스·테스트에 RatingInput 참조가 없으며 브라우저 오류도 관찰되지 않았다. Mobile 스토리의 내부 완료 상태를 기다리는 첫 검사 harness는 타임아웃이 발생해, 재검증은 play가 없는 Default 스토리에서 화면 폭·모바일 클래스를 지정하고 직접 상호작용을 검사했다.

## 러닝 프로필 목업 분리 (2026-10-19)

디자인 미확정인 러닝 프로필 전용 페이지·본문·질문 컴포넌트·질문 데이터는 `src/shared/Mockup/running-profile/`에 모은다. RunningProfilePage·RunningProfileContent는 기존 mypage feature에서, ProfileQuestionGroup은 공용 molecules/MyPage에서 옮겼다. profileQuestions는 공통 mypage.data에서 `running-profile.data.ts`로 분리했다. 실제 공용 SidebarNavigationLayout·Typography·ProgressBar·Button과 마이페이지 메뉴 데이터는 기존 위치에서 재사용한다. 답변·진행률·완료 판정·버튼 크기·마크업·스타일은 이전 상태를 유지한다.

질문 스토리는 `src/stories/features/Mockup/running-profile/ProfileQuestionGroup.stories.tsx`로 이동하며 Storybook 분류는 `Mockup/RunningProfile/ProfileQuestionGroup`이다. 기존 PC/MO·선택/미선택 4개 스토리와 상호작용 코드는 유지한다. 모든 stories 파일을 src/stories 아래에 두며 .storybook/main.ts의 탐색 규칙은 유지한다. 이전 경로의 중간 재수출 파일은 두지 않고 앱 라우트와 MyPageRouteStory의 import를 새 경로로 연결한다.

검증: 전체 타입 검사·변경 파일 ESLint/Prettier·Panda 생성·Next 및 Storybook production build를 통과했다. 앱 라우트 검사 2개로 기존 URL 목록의 빌드 포함을 확인했으며, Storybook index에서 새 Mockup 분류의 4개 스토리와 이전 분류 제거를 확인했다. 이동 후 브라우저 play·시각 비교는 재실행하지 않았다. Storybook 빌드는 기존 의존성 use-client·청크 크기·플러그인 시간 경고를 포함해 성공했다.

## 카드 링크와 히어로 버튼 크기 지정 (2026-10-19)

MainContentCard는 link 분기를 분리해 size md를 명시하고, HeroCopy의 액션은 size short를 명시한다. 링크 전용 sm/md/lg와 일반 버튼 tall/short 타입 계약을 유지한다. 전체 타입 검사·변경 파일 ESLint/Prettier를 확인했다.

## 단일 확인 버튼 모달의 공통 기본값 (2026-10-19)

확인 버튼은 `fullWidth`도 기본 true로 처리한다. disabled 등 다른 confirmButtonProps만 전달하거나 size/fullWidth가 undefined여도 short/true 기본값을 유지하며 명시적 false는 허용한다. 계정 안내 2곳과 TermsDialog의 중복 fullWidth 지정을 제거했다. 기존 ShortFullWidth 스토리는 기본값을 사용하고 ContentWidth 스토리로 false 재정의를 제공한다. 타입·변경 파일 ESLint/Prettier와 브라우저 기본/false/disabled/MO 옵션 적용 및 기존 확인·닫기·Escape play를 확인했다. fullWidth는 기존 ModalDialogFooter의 버튼 너비 규칙 안에서 적용된다.

SingleActionDialog의 확인 버튼은 기본 short이며 명시적인 tall 지정은 계속 지원한다. 계정 안내·주소 검색의 중복 short 설정은 제거했다. TermsDialog도 별도 크기 지정 없이 공통 short/fullWidth 기본값을 사용한다.

검증: Panda 생성·전체 타입 검사·변경 파일 ESLint/Prettier, Edge headless에서 단일 모달 PC/MO·disabled·fullWidth·마케팅 안내와 일반 모달 PC/MO 총 7건의 패딩 및 버튼 크기를 확인했다. 기존 단일 모달과 마케팅 안내의 PC/MO play 4개도 통과했다. production build는 실행하지 않았다.

## ProfileQuestionGroup 화면 확인 스토리 (2026-10-19)

`Molecules/MyPage/ProfileQuestionGroup`에 PC/MO 각각 미선택·선택 스토리 4개를 추가했다. 실제 profileQuestions의 첫 질문을 사용하며 클릭으로 단일 선택을 변경하고 Controls로 초기 value를 바꿀 수 있다. 플랫폼 Provider와 platform 클래스를 함께 지정해 PC 3열·MO 1열을 재현한다.

검증: 타입 검사·스토리 ESLint/Prettier 및 Edge headless에서 4개 스토리의 렌더링·열 배치·클릭 후 선택 클래스 변경을 확인했다. 모바일 스크린샷에서는 기존 Button과 option 스타일 충돌에 따른 테두리 중첩과 선택 배경색 미적용도 관찰했다. 이 변경은 스토리만 추가하며 컴포넌트 스타일은 수정하지 않았다. production build는 실행하지 않았다.

## 미사용 ProductCompareButton 제거 (2026-10-19)

`src/components/common/molecules/ProductCompareButton/ProductCompareButton.tsx`는 자체 컴포넌트·props 타입 선언 외 import·재수출·사용처·스토리가 없어 삭제했다. 앞선 short 명시 작업에 포함됐던 미사용 버튼 한 곳도 함께 제거한다. frontmatter의 해당 경로는 삭제 전 검토 출처다.

## 미사용 ProductActionBar 제거 (2026-10-19)

`src/components/common/molecules/Product/ProductActionBar.tsx`는 저장소 검색에서 자체 선언 이외 import·export·스토리·사용처가 없어 삭제했다. 실제 상품 상세 구매 액션은 `src/components/features/product/ProductPurchaseActions.tsx`가 담당한다. 앞선 short 명시 작업에 포함되었던 해당 파일의 버튼 두 개도 삭제 대상이며, 나머지 크기 명시 변경은 유지한다.

## 영향 목록 버튼의 short 명시 (2026-10-19)

사용자가 선택한 크기 미지정 일반 버튼·자체 스타일 버튼·간접 사용처에 short 크기를 명시했다. 직접 Button/ButtonLink와 ToggleButton·LoadMoreButton 호출, SegmentedControl 기본형과 RatingInput render 버튼을 합해 65개 JSX 위치에 `size="short"`를 지정했다. 주소 검색·마케팅 수신내역 팝업은 SingleActionDialog 호출의 `confirmButtonProps.size`를 short로 지정했다. 공용 SingleActionDialog·ToggleButton·LoadMoreButton의 기본값과 다른 호출자의 옵션은 바꾸지 않았다.

홈 MainContentCard는 link 분기에서 지원되는 md를 명시하고, 테두리형 primary/secondary 분기만 short로 지정한다. link의 size는 sm/md/lg 계약을 유지한다. 별도 표로 안내했던 검색 headerSearch·모바일 filterTrigger, 이미 tall이던 인증·로그인 주요 버튼과 아이콘 전용 닫기 버튼은 이번 지정 목록에 포함하지 않는다.

short 기본 높이는 웹·모바일 모두 40px, 좌우 내부 여백은 16px이며 라벨은 CTA2를 사용한다. 호출자의 별도 높이·Typography·important 선언은 계속 적용되므로 모든 버튼의 계산 높이나 글자가 일률적으로 같아지는 변경은 아니다. 크기 지정 외 이벤트·상태·라우팅·접근성 속성은 유지한다. 작업 트리 출처는 frontmatter에 기록한 관련 TSX다.

검증: 52개 TSX의 추가 short JSX 위치 65개를 AST로 확인했고, 전체 타입 검사·변경 TSX ESLint/Prettier·Panda 생성·Next production build를 통과했다. 실제 Button/ButtonLink/ToggleButton/LoadMoreButton의 웹·모바일 12개 SSR 조합에서 short 높이·여백 클래스와 14px CTA, 기본 tall 대조군의 48px·24px·16px를 확인했다. 공용 Button 및 전달 래퍼 3개의 소스가 변경되지 않았음도 확인했다. Edge headless가 DOM 결과를 반환하지 않아 브라우저 계산 스타일·화면 비교는 검증하지 못했다. SSR 검사는 생성 클래스·구조 확인 범위다.

## 버튼 유형별 기본 크기와 라벨 (2026-10-19)

Button의 link 기본 size는 md이며, 생략해도 tall/CTA1 래핑을 받지 않는다. 일반 버튼의 tall/short는 CTA1/CTA2를 유지한다. headerSearch/filterTrigger는 CTA 자동 래핑과 중복 라벨 크기·굵기 지정을 제거하고 HeaderSearch·MobileProductFilterTrigger에서 Typography body4를 직접 전달한다. ButtonDocs 예제와 복사 코드도 같은 조합을 사용하고 DefaultLink 스토리로 size 생략 사례를 제공한다. 회원가입 주소 검색은 size md를 명시한다.

검증: 전체 타입 검사·변경 파일 ESLint/Prettier, Panda 생성, Edge headless에서 검색 PC/MO 열기·웹 14px/400·178×36px·hover/focus 색 상속, 필터 375/768px의 14px/400·32.2px 높이·모달 열기, 기본 link 웹/모바일 14px/500·CTA 래퍼 부재 및 일반 tall/short 표시를 확인했다. production build는 재실행하지 않았다. 출처는 frontmatter의 작업 트리 경로다.

## 상품상세 구매 버튼과 옵션 표시 (2026-11-30)

공통 Button의 primary·secondary는 라벨 표시를 선택할 수 있다. labelStyle을 생략하거나 undefined 또는 standard를 전달하면 기존 표시 규격을 따른다. purchase는 공통 Button 안에서 Pretendard Bold와 130% 줄높이를 사용한다. tall 라벨은 16px/20.8px, short 라벨은 15px/19.5px이다. 상품 상세의 장바구니·구매 액션이 이 옵션을 사용한다. 출처는 [Button.tsx](../../src/components/common/atoms/Button.tsx)와 [상품상세 시안 대조](routing.md#신발-pc의류-모바일-상품상세-시안-대조-2026-11-30)다.

ProductColorSelector의 상세 모드는 선택 컬러명의 언어·클래스를 선택적으로 받는다. ProductSizeSelector는 선택적 모바일 열 수를 하위 선택기에 전달한다. 생략 또는 undefined이면 장바구니·오류 상태는 4열, 일반 상품상세는 5열이다. 모바일 의류 상세가 Pretendard 컬러명과 4열을 지정한다. [컬러 선택기](../../src/components/common/molecules/ProductOptionSelectors/ProductColorSelector.tsx) · [사이즈 선택기](../../src/components/common/molecules/ProductOptionSelectors/ProductSizeSelector.tsx).

## 모바일 의류 PDP 간격 (2026-11-30)

컬러 제목은 [상품 상세의 첫 번째 컬러명 표시](#상품-상세의-첫-번째-컬러명-표시-2026-12-04)를 따른다. 사이즈 가이드 라벨은 12px, 자 아이콘은 16px이고 아이콘·라벨 간격은 8px이다. 상품 정보의 추천 활동 레이블은 16px/600, 값은 16px/400이다. 375px에서 레이블은 x=16px, 값은 x=104px에 있다. [상품상세 시안과 작업 트리 출처](routing.md#상품-정보-pc모바일-타이포와-간격-2026-11-27).

모바일 의류의 상품 고시 정보·배송 및 반품·관리 방법 트리거는 최소 46px이며 구분선을 포함한 접힌 행은 47px이다. 빈 상품 문의 상태에서는 안내 목록 앞의 기존 24px 외부 간격을 제거한다. 스타일은 `pdp.recipe.tsx`에서 관리한다. Codex가 375px 브라우저에서 세 행의 높이와 각 항목의 열기·닫기를 확인했다. [시안과 작업 트리 출처](routing.md#신발-pc의류-모바일-상품상세-시안-대조-2026-11-30).

## Button 내부 스타일 병합 (2026-10-19)

작업 트리 출처는 `src/components/common/atoms/Button/Button.tsx`다. 외곽은 `button.raw()`와 아이콘 전용/variant 스타일을 한 `css()` 호출에서 합친다. content·label·아이콘 전용 선언은 `css.raw()` 객체로 보관하며 content의 headerSearch 정렬과 label의 link 줄 높이도 각각 한 `css()`에서 병합한다. 같은 조건·속성의 값을 먼저 결정하므로 생성 CSS의 클래스 선언 순서에 의존하지 않는다. Panda는 여전히 속성별 클래스를 여러 개 생성한다.

headerSearch 내용에는 `justifyContent: space-between`, link label에는 `lineHeight: 1.3`, 아이콘 전용 외곽에는 기본 높이 변수 24px·수평 여백 변수 0px가 남는다. density의 모바일 조건, fullWidth와 variant의 나머지 값, DOM·props·상태 처리·외부 className 후행 연결은 유지한다. 외부 className의 충돌 해결까지 보장하는 API는 아니다.

## 밑줄 없는 텍스트 링크 변형 (2026-10-21)

Button의 `link` variant는 밑줄 텍스트 링크, `plain` variant는 밑줄 없는 텍스트 링크다. 두 변형 모두 높이는 콘텐츠에 맞고 패딩은 0이라 별도 여백 없이 사용한다. SearchKeywordButton은 `plain`을 사용한다. ButtonDocs와 Storybook에 두 스타일 예제를 두고 ToggleButton도 두 variant를 전달한다. 출처는 `src/components/common/atoms/Button/Button.tsx`, `ButtonDocs.tsx`, `ToggleButton.tsx`, `src/stories/components/common/atoms/Button/Button.stories.tsx`, `src/components/common/organisms/Search/SearchKeywordButton.tsx`다.

## Button chip 변형과 추천 검색어 (2026-10-21)

Button에 단일 크기 `chip` variant를 추가했다. size 옵션은 없고 높이 36px, 패딩 9px 14px, body4 14px medium을 Button 자체에서 적용한다. 추천 검색어는 선택 상태를 토글하지 않고 검색 결과로 이동하는 버튼으로 이 변형을 사용한다. ButtonDocs·Button Storybook에 chip 예시를 제공한다.

출처는 작업 트리의 `src/components/common/atoms/Button/Button.tsx`, `ButtonDocs.tsx`, `Button.type-test.tsx`, `ToggleButton.tsx`, `src/stories/components/common/atoms/Button/Button.stories.tsx`, `src/components/common/organisms/Search/RecommendedSearches.tsx`다.

실제 Button TSX와 Panda 런타임을 사용한 임시 SSR 검사 180개 조합에서 variant·size·density·아이콘 전용·fullWidth를 바꾸며 동일 조건·속성 중복 제거, 정렬·줄 높이·아이콘 전용 기본 변수와 호출자 클래스 보존을 확인했다. 타입 검사·변경 파일 ESLint·Prettier·Panda 생성·Next 프로덕션 빌드도 통과했다. 전체 lint는 기존 `.tmp-storybook-ia-routes/assets/` 등의 생성 파일 오류가 포함되어 실패했다. 이는 브라우저의 계산 스타일이나 fo-web 통합 화면 검증을 대신하지 않는다.

## 마이페이지 폼 포맷 정리 (2026-10-19)

MyPageAddresses와 MyPageProfile의 기존 JSX·객체·함수 표현을 Prettier로 정리했다. 이 포맷 변경 자체는 상태·검증·문구·스타일 값을 바꾸지 않는다. 기능 변경은 별도 커밋의 Form 전수 점검에 기록한다.

## 회원가입·휴대폰 인증 오류 문구 보완 (2026-10-19)

비밀번호 외 코드 점검에서 휴대폰 필수 약관의 설명 문구 누락, 아이디 안내 조건과 실제 검증 차이, 화면별 이메일 규칙 차이와 확인 상태 불일치를 수정했다. 필드 문구는 FormField.error로, 약관 그룹은 StatusMessage.error와 section의 aria-describedby로 연결한다. 약관의 기존 개별 빨간 표시·모두동의 동작은 유지한다. 상태 소유자와 규칙은 [상태 문서](state.md#회원가입휴대폰-인증-오류-상태-보완-2026-10-19)를 참고한다.

PhoneVerification의 Mobile 스토리에 PlatformProvider를 연결해 실제 모바일 Typography 컨텍스트도 적용한다. PC·모바일 RequiredAgreements는 일부 동의 시 남은 오류, 전체 동의 후 해제, 요청 후 동의 취소 시 재표시를 확인한다. Signup FieldValidation은 아이디·이메일 오류 후 완료, Registration EmailCheckState는 이메일 변경 시 안내 해제·다른 필드 오류 후 이메일 확인 유지·다음 단계 진행을 검사한다.

사용자가 제공한 전체 화면 축소 이미지에서 세부 문구를 확정할 수 없고 Figma 원본은 재인증 오류 상태다. 추가 문구는 현재 화면 안내와 코드에서 확인한 누락을 보완한 것이며 두 Figma 영역 전체와의 일치를 주장하지 않는다. 기존 가입 완료 화면, 이메일 확인의 info 데모 안내와 실제 인증 결과 미연결 계약은 유지한다.

검증 결과: 전체 타입 검사·변경 파일 ESLint·Node 검사 51개·전체 Storybook 빌드가 통과했다. 로그인·재설정·가입·회원정보·휴대폰의 정적 Chromium 검사 27개가 모두 통과했고, 이번 추가 시나리오 6개는 PC와 모바일에서 각각 실행했다. 기존 a11y todo 경고는 별도다.

## 비밀번호 오류 안내 일관성 보완 (2026-10-19)

로그인 스크린샷과 현재 코드에서 확인한 충돌을 수정했다. 가입·로그인·재설정의 규칙과 오류 문구는 [공통 정책](state.md#가입로그인재설정-비밀번호-정책-2026-10-19)을 따른다. SignupDetailsStep의 8자 이상 placeholder도 10~12자·문자 조합 안내로 변경했고, 기본 정보 오류 안내에 무조건 8자 규칙을 덧붙이던 문구를 제거했다.

PasswordResetField는 오류 문구·색상·설명 id·invalid를 FormField.error에 위임한다. 별도 Typography 오류 출력과 required일 때 문구를 숨기는 분기를 제거해 빈 값 제출에서도 두 필드의 오류를 읽을 수 있다. 비밀번호 보기/숨기기와 완료 모달은 유지한다. 재설정 PC·모바일의 빈 값 문구·색상·접근 가능한 설명·10자 비밀번호 완료, 일반 가입의 8자 거부 후 10자 완료, 회원정보 가입의 공백 포함 값 거부 후 수정 스토리를 추가했다.

Figma 원본은 재인증 오류로 대조하지 못했다. 서버 확인이 필요한 중복 이메일·잘못된 인증번호에 임의의 성공/실패 결과를 추가하지 않는다. 현재 작업 트리에서 전체 타입 검사·변경 파일 ESLint·Node 테스트 48개·전체 Storybook 빌드는 통과했다. 이전 절의 전체 검사 실패 기록은 당시 작업 트리를 나타낸다.

최종 정적 브라우저 검사는 로그인 9개·재설정 8개·일반 가입 2개·회원정보 가입 2개, 총 21개를 모두 통과했다. 신규 가입 정책 검사는 PC와 모바일에 모두 명시적 password-policy 태그를 부여했다. 375×812 모바일 캡처에서 재설정의 빈 두 입력 아래 오류 문구와 빨간 테두리를 확인했다. 기존 a11y todo 경고는 별도로 남아 있다.

## 로그인 형식 오류 안내 보완 (2026-10-19)

LoginForm의 이메일·비밀번호에 첨부 디자인의 필드별 오류 문구를 FormField.error로 연결했다. Error·MobileError 스토리는 공통 누락 안내 대신 두 문구와 각각의 빨간 테두리·TextInput 오류 상태·접근 가능한 설명을 표시한다. 로그인 검증 규칙과 제출 이후 수정 계약은 [상태 문서](state.md#로그인-필드-오류)를 참고한다. LoginFlow의 정상 비밀번호 예시도 새 규칙에 맞췄으며 InvalidFormats·MobileInvalidFormats에 이메일 형식, 비밀번호 길이 경계·문자 조합·공백 오류 및 수정 후 성공 검사를 추가했다.

변경한 로그인 TSX 3개는 ESLint를 통과했다. 전체 타입 검사는 작업 트리의 ButtonDocs·ProductDetailSections·SupportExperiencePage JSX 문법 오류로, 전체 Storybook 빌드는 ButtonDocs·ProductDetailSections 문법 오류로 실패했다. 이 파일들은 이번 수정 범위에 포함하지 않는다. 이전 전수 점검의 성공 기록은 당시 코드 기준이며 이번 작업 트리 전체의 성공을 뜻하지 않는다.

로그인 소스·스토리와 실제 의존 코드를 포함한 별도 tsconfig의 타입 검사는 통과했다. 저장소 설정을 재사용하고 로그인 스토리만 선택한 임시 Storybook production build도 통과했다. 임시 설정·빌드 결과는 node_modules/.cache 아래에만 생성했다.

정적 빌드를 Chromium에서 실행한 로그인 스토리 9개가 모두 통과했다. Error·MobileError의 두 문구 계산 색상·aria-invalid·접근 가능한 설명, PC·모바일의 빈 값·형식·비밀번호 경계값·수정 후 로그인, 기능 미연결 안내를 확인했다. 375×812 캡처에서도 두 문구와 빨간 테두리가 표시됨을 확인했다. 기존 a11y todo 경고는 별도이며 전체 접근성 검증을 뜻하지 않는다.

## 전체 페이지 Form 점검 이후 계약 (2026-10-19)

63개 App Router 페이지 및 공통 검색·푸터의 검사 목록과 재현 시나리오는 [전수 점검 보고서](../development/form-state-audit.md)에 기록한다. 아래 계약은 2026-10-16의 ‘Form 오류 상태 전달 조사’에서 발견한 누락을 보완한 현재 구현이다.

- Select는 TextInput처럼 FormFieldContext의 오류·required·disabled·htmlFor·설명을 소비한다. 자체 invalid 또는 부모 invalid는 OR로 합치며 aria-invalid=true로 명시한 TextInput/Select에도 오류 테두리를 적용한다.
- Dropdown은 선택적 invalid를 받으며 자체 error·부모 invalid와 합쳐 상태/테두리를 표시한다. 부모 label/id와 오류 설명, 필수·비활성 상태를 연결하고 포커스·팝업이 열려도 오류 테두리를 유지한다.
- Checkbox·Radio·RatingInput·RangeInput·NumberStepper·SizeSelector는 Base UI의 필드 상태를 유지하면서 빨간 오류 표시를 추가한다. 서버 렌더링에서도 설명을 연결하도록 FormFieldContext.describedBy를 전달한다. Terms의 문구도 부모 오류를 반영한다. Fieldset·검색/필터 자체에는 신규 필수값 규칙을 추가하지 않는다.
- StatusMessage는 선택적 id로 오류 설명 연결을 지원한다. error #A60000, success #16794b, info #4D4D4D와 기존 alert/status 계약은 유지한다. 인증·중복확인의 서비스 미연결 안내는 info이며, 전용 완료 화면은 기존 디자인을 유지한다.
- 인증번호의 길이 오류는 해당 FormField.error로, 인증 만료는 error 안내로 표시한다. 회원가입 주소·약관·기본정보, 배송지·프로필·리뷰·문의·상품 사이즈·주문·쿠폰의 기존 검증 규칙을 필드 표시/설명과 연결한다. native required/type=email 검증에 의존하던 제출 경로는 동일한 규칙을 커스텀 상태로 표시한다. 주소 모달은 필수 두 입력이 있어야 확인으로 닫힌다.

실제 실행한 검사 수·PC/모바일 결과·기존 임시 산출물의 ESLint 영향과 a11y todo 경고는 보고서의 검증 기록을 참고한다. 스토리 추가와 실행 완료를 구분한다.

## 상태 안내의 tone 색상 (2026-10-16)

### Form 오류 상태 전달 조사

FormField는 `invalid || Boolean(error)`를 프로젝트 FormFieldContext.invalid 및 Base UI Field.Root.invalid로 각각 전달한다. 프로젝트 Context의 직접 소비자는 TextInput뿐이며 일반 input·password·multiline textarea 모두 `invalid || field.invalid`로 aria-invalid/data-invalid를 설정한다. boxed의 테두리는 FormField가 소유하므로 자식 TextInput.invalid만 설정하면 외곽 테두리에 역전파되지 않는다. StatusMessage.tone은 이 Context와 연결되지 않는다.

네이티브 Select는 자체 invalid prop만 읽고 부모 Context를 소비하지 않는다. Checkbox(단일/그룹), Radio, RatingInput, SizeSelector, RangeInput, NumberStepper는 내부 Base UI가 Field Context를 읽어 오류 접근성 상태를 전달받지만 프로젝트 스타일에 오류 색상 규칙이 없다. Dropdown도 Base UI 상태는 전달받으나 빨간 테두리와 내부 오류 문구는 자체 error prop에만 의존한다. Terms의 hasError는 자체 invalid/error만 읽는다. Fieldset·SegmentedControl·EmailSignupField는 오류 Context를 소비하지 않으며 SearchField의 내부 TextInput은 상속되지만 검색 외곽 테두리에 오류 스타일은 없다. FormField.Message를 자식 슬롯으로 추가하는 것만으로 부모의 hasError가 설정되지는 않는다.

조사 근거는 해당 컴포넌트 소스와 설치된 `node_modules/@base-ui/react`의 Field/Checkbox/RadioGroup/Select/Slider/NumberField 구현이다. Base UI의 Checkbox·CheckboxGroup·RadioGroup·Select·Slider·NumberField를 invalid Field.Root 안에서 서버 렌더링해 aria-invalid/data-invalid 출력을 확인했다. 전체 조합의 브라우저 검증을 의미하지 않는다. 로그인의 연결 수정은 [상태 문서](state.md)에 기록한다. Login Error 스토리는 `var(...)` 표현 자체와 계산된 rgb를 비교하지 않고, `--colors-red-100`의 실제 값을 읽어 toHaveStyle에 전달한다. CSS 변수 누락도 검사하며 필드 상속 실패와는 구분한다.

`StatusMessage`는 Panda CSS의 `data-tone` 선택자로 error는 의미 토큰 `error`(#A60000), success는 #16794b, info는 `text.subtle`(#4D4D4D)을 적용한다. 속성만 출력하던 기존 구현에는 색상 규칙이 없어 로그인 Error 안내가 기본 검정색으로 표시됐다. 호출자의 className은 함께 유지하고 오류의 alert/assertive, 나머지의 status/polite 및 aria-atomic 계약은 유지한다.

Atoms/StatusMessage의 세 tone과 Login의 Error·MobileError에 실제 적용 색상 검사를 둔다. Panda 생성, 타입 검사, 변경 파일 ESLint와 Storybook production build를 통과했다. 브라우저에서 로그인 PC·모바일 플랫폼의 error 색상 rgb(166, 0, 0)을 확인했고 MobileError play의 콘솔 오류가 없었다. 캡처의 ProductColorSelector heading 오류는 로그인과 다른 스토리의 검사이며, 현재 Desktop 스토리를 직접 열었을 때 h2와 두 번째 컬러 선택을 확인했고 콘솔 오류는 재현되지 않았다. 과거 오류의 발생 원인은 확정하지 않는다.

## 주문 상태 조회 링크

2026-10-16 OrderStatusTracker의 “전체 보기 →” Typography에 tertiary tone을 명시했다. body5 타입과 기존 링크 경로·주문 상태 목록은 유지한다. 타입 검사·변경 TSX ESLint 통과. Prettier는 이 파일의 CRLF 줄바꿈 기준으로 통과했으며 브라우저 시각 검증은 수행하지 않았다.

## Typography 스타일 미적용 옵션

2026-10-16 `variant` prop의 기본값을 `unstyled`로 지정했다. variant 및 해당 플랫폼의 web/mo를 생략하면 recipe를 적용하지 않고 네이티브/상위/호출자 스타일을 사용한다. web/mo가 있으면 기존 플랫폼 선택 순서대로 우선한다. 기존 기본 body 타입이 필요한 호출자는 `variant="body"`를 명시해야 하며, unstyled에서는 weight·언어별 타입 스타일을 생략하고, 명시한 tone만 독립적으로 색상을 적용한다(2026-10-19 보완). 타입 검사·변경 파일 ESLint·Storybook production build를 통과했다. 전체 호출 화면의 시각적 동일성을 검증한 것은 아니다.

2026-10-16 `Typography`에 `unstyled` variant를 추가했다. 현재 플랫폼의 web/mo와 variant에서 선택한 값이 unstyled이면 typography recipe를 생략해 weight·언어별 타입 스타일을 적용하지 않는다. 2026-10-19부터 명시한 tone은 색상 전용 recipe로 적용하며, tone 생략 시 색상 선언도 추가하지 않는다. 호출자의 className·네이티브 속성·자식과 as 태그는 유지한다. 기존 variant와 플랫폼별 선택 순서는 유지한다.

## 상품 상세 컬러 선택 배치 수정 (2026-10-16)

ProductColorSelector는 PC에서 `repeat(auto-fill, 80px)` 그리드로 영역 너비에 맞춰 줄바꿈하고, 모바일에서만 flex 한 줄·가로 스크롤을 사용한다. 썸네일 80×53px, 항목 간격 8px, 선택 밑줄·focus 표시, 모바일 너비 확장과 오른쪽 여백은 유지한다. 공통 Radio의 기본 `display: grid`·gap=4와 원자 유틸리티 생성 순서가 충돌하지 않도록 `&[role="radiogroup"]`에 display·열 정의·간격을 지정하고 모바일 display를 같은 선택자에서 분기한다. 공통 Radio나 발볼 선택기의 스타일은 변경하지 않는다.

기존 PC/모바일 스토리에 배치·80×53px 크기·8px 간격·선택 변경 확인을 위한 play 함수를 추가했다. PC는 여러 행과 가로 넘침 없음, 모바일은 한 행과 내부 스크롤을 검사하도록 구성한다. Panda 생성·타입 검사·변경 파일 ESLint·Next.js production build·Storybook build와 OKF 작업 트리 매핑 검사를 통과했다. 생성 CSS에서 PC 열 정의와 모바일 한정 display 분기를 확인했다. 사용 가능한 브라우저가 없어 play 함수의 실제 실행과 화면 조작 검증은 수행하지 않았다.

## 확인 버튼 하나를 가진 팝업 (2026-10-16)

커밋 전 검증(Codex): 기본 `npm run lint`는 기존 `.tmp-storybook-*` 생성 산출물을 포함해 실패했다. `npm run lint -- --ignore-pattern ".tmp-*/**"`로 임시 산출물을 제외한 전체 린트를 통과했다. 생성 파일과 ESLint 설정은 변경하지 않았다. 스테이징된 소스·문서에 대해 `npm run okf:check`도 통과했다.

`molecules/SingleActionDialog`는 `ModalDialog`의 footer에 primary 확인 버튼 하나를 구성한다. `ModalDialogProps`에서 footer를 제외한 표시 계약과 `onConfirm`, 기본값이 확인인 `confirmLabel`을 받는다. `confirmButtonProps`는 short/tall 크기, fullWidth, density, disabled, className만 허용하며 버튼 variant와 클릭 콜백은 공용 계약으로 유지한다. 이 래퍼는 자동으로 모달을 닫지 않는다. 확인은 `onConfirm`만 실행하고, 헤더 닫기·ESC·바깥 영역 닫기는 기존 `onOpenChange`를 사용한다.

AlreadyRegisteredModal은 short/fullWidth 버튼을, MarketingConsentSummaryModal은 기본 크기/fullWidth 버튼을, AddressSearchModal은 기본 버튼을 사용하도록 이전했다. 두 계정 안내의 확인 콜백과 주소 모달의 `onOpenChange(false)`를 유지한다. 새 DOM 래퍼를 추가하지 않아 ModalDialogFooter의 직접 버튼 너비와 모바일 표시 계약이 동일하다. TermsDialog도 SingleActionDialog를 사용하며 tall/fullWidth 확인 버튼, 확인 시 닫기, 모바일 fullscreen·scrollFade와 버전 전환 버튼은 유지한다. 나머지 기능별 footer는 이번 변경 범위에 포함하지 않는다.

공용 Storybook은 기본·short/fullWidth·사용자 문구·disabled·controlled 상호작용·모바일 사례를 제공한다. play 함수는 확인 콜백과 자동 닫기 없음, 헤더/ESC 닫기에서 확인 콜백 미호출을 검증하도록 작성했다. 브라우저가 없어 play 함수는 실행하지 않았으며 타입 검사·변경 범위 ESLint·Panda 생성·Next.js production build·Storybook 빌드와 OKF 작업 트리 매핑 검사를 통과했다.

## 대분류 간 공용 팝업 (2026-10-16)

기능별 독립 모달 분리 이후, 사용자 승인 범위에 따라 공용 표현과 업무 정책을 구분했다.

- `molecules/ConfirmDialog`는 공통 `ModalDialog` 위에 확인·취소 액션을 구성한다. `title`, `children`, `closeLabel`, 크기·모바일 표시 옵션, 버튼 문구와 `onConfirm`을 받는다. 취소는 `onOpenChange(false)`만 호출하고 확인 후 닫기·삭제·로그아웃 등은 부모가 결정한다. `fullWidthActions`는 기존 HStack 전체 너비/gap=2 배치와 직접 버튼 footer 배치를 보존한다. 배송지 삭제·재입고 취소·탈퇴 확인과 공용 LogoutDialog가 사용한다.
- `organisms/Address/AddressSearchModal`은 회원가입에서 공용 영역으로 이동했다. 회원가입과 마이페이지 배송지 추가/수정이 동일한 controlled 값/콜백 API를 사용한다. 마이페이지의 우편번호 버튼은 고정 목 주소를 주입하는 대신 팝업을 연다. 팝업 입력은 부모 draft에 즉시 반영되고 확인·닫기에서 입력을 롤백하지 않는다. `idPrefix`로 호출부별 label/id를 구분한다. 실제 주소 검색 서비스는 여전히 연결하지 않았으며 수동 입력 미리보기다.
- `organisms/Account/LogoutDialog`는 MyPage 접두사를 제거한 공용 로그아웃 확인 표현이며 실제 로그아웃은 MyPage가 처리한다. `AlreadyRegisteredModal`도 가입 폴더에서 Account로 이동했고 기존 PhoneVerificationPage 호출을 연결했다. 두 팝업의 현재 업무 호출부는 각각 한 곳이며 다른 진입점의 미래 사용을 이미 구현한 것으로 간주하지 않는다.
- `organisms/Account/MarketingConsentSummaryModal`은 `open`, `items: readonly { label, value }[]`와 닫기·확인 콜백을 받는다. 회원가입의 동의값 문자열 변환과 통합 SMS·카카오 항목은 기능 내부 어댑터가 담당한다. 공용 컴포넌트는 RegistrationContent 타입에 의존하지 않으며 별도 채널 표시도 지원한다. 마이페이지 저장 흐름에 새 안내를 추가하지 않았다.
- `organisms/Terms/TermsDialog`는 제목·표시 레이블·본문 children·선택 날짜 문구와 선택적인 `version: { previous, onChange }`를 받는다. 본문 article·모바일 fullscreen·scrollFade·footer 확인은 공용 표현에, 임시 약관 내용과 이전 약관 준비 안내·일자는 SignupTermsDetail에 남긴다. 약관 문구·날짜의 실제 서비스 연동은 추가하지 않았다.

회원가입 약관 상세의 ‘이전 약관 보기’는 기능 내부 `PreviousTermsPicker`를 연다. 데스크톱은 공통 `ModalDialog` md(568px) 안에 시행일을 고르는 공통 `Radio` 목록과 확인 푸터 버튼을 제공한다. 모바일은 같은 모달의 하단 시트 배치에서 날짜 휠 형태를 유지한다. 두 화면은 Figma에 기재된 7개 날짜를 사용한다. 날짜 선택 후 기존 이전 약관 준비 안내로 전환하며, 실제 약관 본문을 날짜별로 연결하는 기능은 추가하지 않았다. `SignupTermsPage`가 열림 상태를 소유하고 `SignupTermsContent`가 두 모달을 조합한다. PC·모바일 상호작용 스토리는 날짜 선택과 확인, 닫기를 각각 검사한다. 출처는 작업 트리의 `src/components/features/signup-terms/PreviousTermsPicker.tsx`, `SignupTermsPage.tsx`, `SignupTermsContent.tsx`, `src/stories/features/signup-terms/SignupTermsPage.stories.tsx`와 Figma `957:30452`이다.

`AccountUnlockCompletePage`는 Figma desktop `957:30471`·mobile `957:29862` 기준의 완료 화면이다. 웹 본문은 최소 높이 600px, 상단 96px·좌우 144px·하단 124px, 콘텐츠 폭 500px이며 모바일은 헤더 높이를 뺀 화면 높이, 상단 40px·좌우 16px·하단 32px을 사용한다. 제목-안내 간격은 12px, 제목 아이콘은 18px, 안내-버튼 간격은 36px이다. 제목은 웹 28px·모바일 22px, 안내는 양쪽 모두 16px이다. 일회성 css 선언 대신 Panda JSX 레이아웃 속성을 사용하고 잠금 해제 아이콘은 Figma 노드 `957:30479`의 SVG를 `Icon` 공통 자산으로 등록해 사용한다. `Atoms/Icon`의 `AllAvailableIcons` Storybook 목록에도 포함한다.

새 공용 팝업 6종은 `src/stories/components/common/`에 대응 스토리를 둔다. 확인·취소/ESC, 주소 입력/다시 열기, 동의내역 확인, 약관 버전 전환을 위한 play 함수를 추가했고 PC·모바일 사례를 제공한다. AlreadyRegistered 스토리 이동에 맞춰 IA 링크를 `organisms-account-alreadyregisteredmodal--default/mobile`로 갱신했다.

검증(Codex): Panda 생성, 타입 검사, 변경 TSX ESLint, Next.js production build, Storybook build와 기존 계정 복구/App Router 테스트 5개 통과. 이 세션에는 사용 가능한 브라우저가 없어 play 함수와 화면 상호작용은 실행하지 않았다. 빌드 성공을 브라우저 검증으로 기록하지 않는다.

2026-10-16 표시 옵션 커밋 전 검증(Codex): 타입 검사·Carousel 폴더 ESLint·Prettier·Storybook 빌드 통과. 이번 커밋 작업에서 브라우저 상호작용 검증은 추가 실행하지 않았다. Storybook 빌드는 의존성의 use client 지시문·청크 크기 관련 경고를 출력했으나 완료됐다.

2026-10-16 CarouselPagination의 `size` prop은 기본 점의 너비·높이를 설정하며 기본값은 `5px`이다. 문자열 또는 숫자(px)를 받고 비활성 너비 애니메이션에도 적용한다. 활성 항목의 21px 너비와 사용자 정의 `renderItem`은 유지한다.

2026-10-16 CarouselScrollbar의 `h`·`mt` props는 높이·위쪽 여백을 설정하며 기본값은 `20px`·`24px`이다. 숫자는 px로 처리하고 내부 수평 트랙에도 같은 높이를 적용한다. 공개 `CarouselViewport`의 `scrollbarHeight`·`scrollbarMarginTop` props로 전달할 수 있다. 기존 표시 조건·Swiper 동기화는 유지한다.

2026-10-16 CarouselControls의 `iconName`·`iconSize` props는 양쪽 화살표의 Icon name·size를 설정하며 기본값은 `carousel-arrow`·`48px`이다. `iconSize`는 문자열 또는 숫자(px)를 받으며 버튼의 너비·높이에도 CSS 변수로 적용한다. 기존 `className`의 버튼·아이콘 스타일 재정의와 기본 화살표의 이전·다음 방향을 유지한다. `Carousel.tsx`에서 `CarouselControlsProps`도 재export한다.

## 지정 기능의 JSX 이전과 내부 영역 분리 (2026-10-16)

사용자가 지정한 run-club·product·mypage·locales·catalog의 개별 DOM/스타일 영역만 Panda JSX로 옮기거나 기능 내부 구성 요소로 분리했다. 기존 공개 props, 플랫폼 선택, 데이터, URL·선택·삭제 상태와 이벤트 처리 정책은 유지한다. 새 구성 요소는 각 기능 폴더 내부에서 조합하며 새 공용 atom·molecule이나 의존성을 추가하지 않는다.

| 영역                 | 책임 분리와 유지 계약                                                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 런클럽 세션 안내     | `RunClubSessionPoster`가 카테고리별 포스터 제목·일자를, `RunClubSessionGuideContent({ title, rows })`가 안내 문구·Facts·주의사항과 스타일을 소유. 부모 Guide는 전체 배경·1532px 중앙 그리드·PC 2열/모바일 1열 조합 유지                                                                                                              |
| 런클럽 빈 상태·Facts | `RunClubEmptyState`가 role=status, PC EmptyState·모바일 340px 안내를 소유. Facts의 바깥은 Box as=dl, 행은 Box로 이전하고 dt/dd·mobileOnly의 중요도 있는 display 조건 유지. hero/guide의 복합 variant는 기존 cva 유지                                                                                                                 |
| 국가 선택            | `LocalesHeading`이 SVG·localeHeading·PC 92px/모바일 minH=15를 소유. Layout 내용 Box는 1200px 상한·기존 여백 유지. Region은 Box as=section이며 `LocaleRegionHeading({ id, name })`과 `LocaleCountryList({ countries })`를 조합. aria-labelledby·제목 ID·링크/국기 순서·4열/2열 column-count 유지                                      |
| 마이페이지 프레임    | Grid as=main에 기존 180px 사이드바·50px gap·최대 너비·70px/120px 상하 여백과 모바일 block/0 여백을 이전. `MyPageBreadcrumbs`가 기존 prefix와 여백을 소유. 콘텐츠 Box는 minW=0 유지                                                                                                                                                   |
| 상품 내역            | `MyPageProductHistoryHeading`, `MyPageRestockList`, `MyPageProductHistoryGrid`, `MyPageProductHistoryNote`, `MyPageRestockCancelDialog`로 표시 책임 분리. items·liked·pendingCancel과 관심 해제/재입고 취소 삭제는 부모에 유지. 자식은 준비된 데이터와 onLikedChange(id, active), onCancelRequest(id), onClose/onConfirm 콜백만 받음 |
| 상품 상세 배치       | `ProductDetailGrid`가 중앙 구매 그리드를 소유. `ProductDetailSupportRegion({ platform })`을 Media(web)·Panel(mobile)에서 재사용해 지원 안내 노출 위치를 유지. `ProductVariantAction`은 옵션 액션의 baseline·space-between 정렬을 소유. Body는 Box hidden=isViewing 유지                                                              |
| 상품 이미지          | 모바일 슬라이드와 이미지 뷰어의 콘텐츠/뷰어/슬라이드 래퍼를 Grid·Box JSX props와 Panda css prop으로 이전. wrapper·순서·ref·현재 인덱스·이미지 크기·썸네일/페이지네이션·Escape/초점 복원은 유지                                                                                                                                       |
| 배송·반품 안내       | `ProductDetailShippingGuide`, `ProductDetailReturnPrecautions`, `ProductDetailDeliverySupport`, `ProductDetailReturnGuide`로 네 안내 영역 분리. 반복되는 section/h3·번호 목록은 기능 내부 `ProductDetailDeliverySection`/`ProductDetailDeliveryList`로 조합. 문구·리스트·전화/경로 링크·반품 단계·반응형 값 유지                     |
| 상품 목록            | MobileProductFilter의 내용은 Box px=4. DesktopProductSort의 두 wrapper는 Box로 이전하고 onBlurCapture·키보드/포인터 선택 판별 ref와 Radio/Disclosure 계약 유지                                                                                                                                                                       |

재입고 취소 다이얼로그의 취소·확인 액션은 사용자 지적에 따라 `ModalDialog.footer` 슬롯으로 옮겼다. 본문에는 안내 문구만 두고 footer의 HStack은 w=100%·gap=2와 두 fullWidth 버튼을 사용한다. 이 변경은 기존 body 내부 액션 배치를 공통 footer 계약으로 수정하는 의도적인 DOM/간격 변경이며, 위 JSX 이전의 시각적 유지 범위와 구분한다. open·onClose·onConfirm 계약과 삭제 상태는 유지한다.

JSX로 옮긴 단일 사용 클래스는 제거했다. Typography 자체의 타입 스케일과 복합 선택자/variant는 기존 css·cva를 유지하며, inline style 객체나 별도 styles.ts 파일을 추가하지 않았다. 새로운 DOM 래퍼를 추가하지 않고 기존 div/section/main/dl에 대응하는 Panda primitive를 사용한다. 기본/빈 상태/모바일/상세는 기존 기능 스토리에서 검증한다.

검증 (2026-10-16, Codex): 국가 선택·마이페이지 상품내역·상품 목록·상품 상세·런클럽 안내의 변경 전 렌더를 저장해 DOM tag·문구·링크·요소 치수를 비교했다. 국가 선택의 제목 ID 연결과 PC 4열/모바일 2열, 런클럽 정원 행의 mobileOnly·빈 상태 role=status, 관심상품 해제 후 빈 상태, 재입고 취소 다이얼로그의 취소/확인, 상품 정렬의 포인터/키보드/blur, 모바일 필터 열기/적용/닫기, 이미지 뷰어의 본문 숨김·썸네일·Escape·초점 복원과 모바일 갤러리 선택을 확인했다. 타입 검사·임시 생성 폴더 제외 전체 소스 lint·프로덕션 빌드·Storybook 빌드가 통과했다. Storybook은 기존 출력 폴더의 복사 충돌을 피하도록 임시 디렉터리에 빌드했다. 재입고 취소 footer 안의 두 버튼 너비·8px 간격·취소/확인, 분리된 이미지 뷰어 Grid의 gap=0·썸네일 선택·Escape·초점 복원도 확인했다.

## 공통 UI 내부 구성 분리 (2026-10-16)

사용자가 지정한 HomeCarouselSection, MainSection, ProductDetails, SiteHeaderContent와 ProductDetailLayout의 내부 영역을 책임 단위로 분리했다. 기존 공개 props와 호출부는 유지하며 새 구성 요소를 별도 공용 API로 승격하지 않는다. 타입을 공유하는 내부 구성 요소는 부모 props를 type-only `Pick`으로 참조하므로 런타임 순환 의존성을 추가하지 않는다.

| 부모                | 내부 구성 요소                                    | 소유하는 계약                                                                                                                                                               |
| ------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HomeCarouselSection | `HomeCarouselRail`                                | Box의 카드 너비·간격 CSS 변수, WEB 슬라이드 스타일·끝 여백, CarouselViewport props와 내부 `viewportKey` 유지. 부모는 Carousel·MainSection·제목·컨트롤·필터 슬롯 조합을 담당 |
| MainSection         | `MainSectionHeader`                               | HStack의 중앙 너비·모바일 여백·제목 Typography·actionSlot. 부모는 section 컨테이너와 본문 너비 모드·세로 간격을 담당                                                        |
| ProductDetails      | `ProductDetailsIdentity`, `ProductDetailsOptions` | Identity는 프로모션·성별·상품명·가격과 gap=1, Options는 활동·색상/발볼 요약과 gap=0. 부모가 showVariantSummary 조건과 두 영역의 gap=4를 유지. 모든 minW=0·w=100% 계약 유지  |
| SiteHeaderContent   | `SiteHeaderInner`                                 | 중앙 max-width·primary/actions HStack과 그룹 간 정렬. 부모는 header landmark·높이·테두리·배경·WEB/모바일 바깥 여백을 담당                                                   |
| ProductDetailLayout | `ProductDetailBody`                               | hidden=isViewing 래퍼, 최대 1532px 내부 구매 Grid와 그 바깥 footer. viewer는 부모에 남아 hidden 영역 바깥에 표시                                                            |

MainSection의 바깥 section은 Panda `Box as="section"`의 JSX props로 전환했다. 정적 그리드 CSS 변수는 Panda `css` prop에 둔다. SiteHeaderContent는 `Flex as="header"`에 기존 css 선언을 완전히 옮겼고 미사용 header 클래스·css import를 제거했다. ProductDetailBody의 그리드는 Grid JSX props를 사용한다. MainSection의 본문 너비 variant 클래스와 HomeCarouselRail의 복합 슬라이드 선택자는 해당 계약을 드러내는 명명된 css 선언으로 유지한다. 동적 카드 계산용 CSS 변수는 Rail의 기존 style 전달을 유지한다.

DOM 래퍼·순서·landmark·숨김 속성·Typography variant·반응형 값·상태 수명을 바꾸지 않았다. 기존 Carousel와 native 의미 요소를 조합했으며 새 Base UI primitive나 의존성은 추가하지 않았다. 내부 구성 요소는 기존 MainSection·HomeCarouselSection·상품 카드·페이지·헤더 스토리로 검증한다.

검증 (2026-10-16, Codex): 분리 전 Storybook 빌드와 분리 후 렌더를 비교했다. 홈 2560/375px, 상품 목록 375px, 상품 상세 2560/375px의 5개 화면에서 2304개 요소의 DOM tag·role·hidden 및 위치/크기가 0.1px 허용 오차 내에서 동일했다. 캐러셀 play 검사의 정확한 클릭 횟수·끝 정렬·뒤로 이동, 필터 변경 후 rail 초기화, 상품 이미지 뷰어의 본문 숨김·Escape·초점 복원을 다시 확인했다. 타입 검사·임시 생성 폴더 제외 전체 소스 lint·프로덕션 빌드·Storybook 빌드가 통과했다.

## 중앙 그리드와 확장 영역 (2026-10-16)

WEB은 최소 1200px 캔버스와 최대 1532px 중앙 그리드를 사용한다. 좌우 기본 여백은 각각 55px이며, 프레임 너비는 `min(100% - 110px, 1532px)`다. 화면이 커져도 본문·구매 패널·버튼·아이콘의 크기를 viewport에 비례해 확대하지 않는다. 모바일은 기존 플랫폼 조건과 16px 여백을 유지한다.

- 헤더·푸터 내용, 홈 Explore, 상품 목록은 중앙 그리드에 정렬한다. 상품 상세의 바깥 프레임은 전체 너비이며 갤러리·구매 패널을 배치하는 내부 그리드만 너비를 제한한다. 추천 상품은 이 그리드의 형제이므로 `100vw`와 음수 margin으로 탈출하지 않는다.
- 홈 Hero 이미지는 전체 너비, 기존 500px 최소·816px 최대 높이와 `object-fit: cover`를 유지한다. 캠페인 문구·버튼은 중앙 그리드에 정렬한다. 큰 화면에서는 이미지 상하가 더 크롭될 수 있다.
- 런클럽 세션 안내의 배경은 전체 너비, 내부 내용은 최대 1532px다. 신청 Hero는 기존의 더 좁은 1340px 상한을 유지한다.
- `MainSection.contentWidth`에 `extended`를 추가했다. 제목은 중앙 그리드에 두고 내용은 그리드 왼쪽에서 바깥 프레임 오른쪽 끝까지 확장한다. 기존 `contained`·`fullBleed`도 유지한다. inline-size query container와 `cqw`를 사용하므로 브라우저 스크롤바 너비나 WEB 최소 캔버스와 `100vw`의 차이로 넘치지 않는다.
- `HomeCarouselSection`은 WEB에서 extended 프레임과 공통 카드 계산을 소유한다. 카드 크기는 중앙 그리드 너비·표시 개수·좌우 gutter로 결정하며, Swiper 뷰포트는 확장 영역의 실제 너비를 사용한다. WEB 슬라이드는 카드 오른쪽에 전체 카드 간격을 두어 첫 슬라이드부터 동일한 간격으로 snap한다. 마지막 슬라이드는 카드 간격 대신 중앙 그리드 바깥 여백을 오른쪽 padding과 너비에 포함한다. 끝까지 이동하면 마지막 카드 오른쪽이 제목/컨트롤 프레임 오른쪽에 정렬되며, 여백만큼 추가 클릭하는 단계가 생기지 않는다. 단일 카드는 padding을 생략한다. 모바일 gutter와 기본 CarouselViewport의 양쪽 gutter 계약은 유지한다. `slideClassName`은 모바일 카드 크기용이며 `railClassName`과 함께 선택 사항이다.
- 홈 Category·Best sellers·Find my HOKA, 상품 상세 추천, 런클럽 추천이 같은 프레임을 사용한다. 데이터·필터·URL·상품 동작은 각 기능에 남긴다. 기존 Typography·Carousel·Base UI 기반 FilterTabs를 재사용하며 새 인터랙션 primitive나 의존성을 추가하지 않는다.
- Best sellers와 Find my HOKA는 `createHomeCarouselPreviewItems`로 테스트용 항목 12개를 표시한다. Best sellers는 필터에 맞는 상품을 최대 12개 사용하며 부족하면 순환 반복한다. Find my HOKA도 기존 5개 카드를 반복한다. 빈 배열은 그대로 비우며, 반복 항목의 React key는 원본 식별자와 위치를 결합하고 원본 링크·상품 ID를 변경하지 않는다. 이 데이터 보충은 홈 wireframe 검증용이다.
- 모바일 상품 카드의 정보·옵션 부모에 `minW=0`, `w=100%`를 적용하고 옵션 스크롤 행의 너비를 부모 안으로 제한했다. 썸네일 개수가 많아도 페이지를 밀어내지 않고 행 내부에서 스크롤한다.

끝 정렬 후속 검증 (2026-10-16, Codex): 2560px에서 중앙 그리드 시작 514px·끝 2046px에 첫/마지막 카드를 맞췄다. `EndAlignedToGrid` play 검사는 중앙 그리드에 표시하는 개수를 제외한 정확한 클릭 횟수 안에 끝에 도달하고 다음 버튼이 disabled 되는지, 이전 버튼으로 같은 횟수 이동하면 시작 정렬과 disabled 상태로 복귀하는지를 확인한다. 끝 여백을 별도 카드나 추가 snap으로 취급하지 않는다. 1200·1920·2560·3840px의 홈에서 Best sellers 7회·Find my HOKA 8회 이동 직후 끝 정렬과 다음 버튼 disabled를 확인했으며, 실제 Next 앱 2560px에서도 같은 클릭 횟수와 끝 좌표 2046px를 확인했다.

Storybook은 2560·3840px 프리셋과 홈·목록·상세·런클럽 상세의 대형 화면 스토리를 제공한다. HomeCarouselSection에는 4/5열, 대형 화면, 단일 항목, 빈 항목, 모바일 스토리가 있다. 모든 스토리는 `src/stories/`에 둔다.

검증 (2026-10-16, Codex): Edge headless에서 홈·상품 목록·상품 상세·런클럽 상세를 375·768·1200·1600·1920·2560·3840px로 렌더해 28개 화면의 페이지 가로 넘침과 WEB 중앙 프레임·헤더·캐러셀 정렬을 측정했다. 1920·2560·3840px에서 Best sellers·Find my HOKA 각 12개 항목, 마우스 드래그와 좌우 컨트롤을 확인했다. 끝 정렬 기준은 후속 수정으로 화면 끝에서 중앙 그리드 끝으로 변경했다. 공통 캐러셀의 단일/빈 항목 컨트롤 비활성화, 필터 변경 시 위치 초기화, 상품 이미지 뷰어의 초점·Escape·복원도 확인했다. 실제 Next 앱의 900px 뷰포트에서 WEB 캔버스 1200px와 레일 55~1200px를 측정했다. 타입 검사·프로덕션 빌드·Storybook 빌드가 통과했다. 기본 lint는 기존 `.tmp*/`의 생성 번들을 검사해 실패했으며, `npm run lint -- --ignore-pattern '.tmp*/**'`는 통과했다.

## 푸터 레이아웃과 모바일 메뉴 (2026-10-16)

브랜드 로고 너비는 PC 104px·모바일 115px이며 높이는 비율에 따라 자동 결정한다. 모바일 메뉴 제목의 세로 여백은 spacing 5, 펼친 패널은 위 0·왼쪽 spacing 7·아래 spacing 4, 링크 간격은 spacing 2를 사용한다. Accordion은 여러 그룹을 동시에 펼칠 수 있다. 사업자 제목은 PC body3·모바일 body4, 모바일 정보 간격은 12px이며 사업자정보확인 링크에 밑줄과 4px 오프셋을 지정한다. Shop 링크는 매장 찾기·본디·클리프톤·스피드고트·마파테·호파라로 구성한다. PC 푸터 여백은 세로 96px·가로 32px로 명시한다.

커밋 전 검증(Codex): 타입 검사·푸터 ESLint·Panda 생성 통과. Prettier 기본 검사는 LF/CRLF 차이로 경고를 보고했으며, 줄바꿈을 각 파일에 맞추면 포맷 차이가 없다. 브라우저 시각·Accordion 동작 검증은 이번 커밋 작업에서 수행하지 않았다.

## 헤더 회원 혜택 배너

2026-10-16 fade·단일 항목 변경 검증(Codex): 타입 검사·변경 TSX ESLint·Prettier·Panda 생성·Storybook 빌드 통과. 이번 작업에서 Storybook play의 브라우저 실행은 수행하지 않았다.

2026-10-16 단일 데이터 처리: `HeaderPromotionCarousel`은 items가 1개면 Carousel·Swiper·Nav를 생성하지 않고 정적 중앙 콘텐츠를 렌더링한다. Nav 공간 없이 좌우 8px 여백만 사용하며 링크·버튼 종류별 배치는 유지한다. 0개면 콘텐츠를 렌더링하지 않고 2개 이상이면 순환 fade를 사용한다. 현재 데모 데이터는 나머지 항목을 주석 처리해 1개를 표시한다. `PromotionNavigation` play는 단일 항목의 문구·Swiper 미생성·Nav 숨김과 다중 항목의 순환을 데이터 개수에 따라 검사한다.

2026-10-16 전환 효과: `HeaderPromotionCarousel`은 `CarouselViewport effect="fade"`를 사용한다. Viewport의 기본값은 `slide`이며 fade는 Swiper EffectFade·전용 CSS와 `fadeEffect.mode="cross-fade"`를 사용한다. fade에서는 한 항목씩 표시하고 자유 이동·슬라이드 간격·모바일 끝 여백을 비활성화한다. 헤더의 좌우 이동 버튼·순환·활성 문구 너비 측정은 유지한다. `PromotionNavigation` play에 fade 클래스와 전환 후 활성 슬라이드 opacity 검사를 추가했다.

2026-10-16 콘텐츠 타이포·정렬 수정: 안내 문구는 PC `body3`·모바일 `body5`, 링크는 PC `textLink2`·모바일 `textLink3`를 명시한다. `memberBenefits`의 VStack에만 `justifyContent="center"`를 적용하고, `details`에는 `undefined`를 전달해 기본 정렬을 사용한다. Panda의 `justifyContent` 타입은 `null`을 허용하지 않는다. 커밋 전 타입 검사·해당 파일 ESLint·Prettier·Panda 생성을 통과했다. 이번 작업에서 브라우저 시각 검증은 수행하지 않았다.

2026-10-16 Nav 간격 수정: 960px까지 확장하던 프레임을 현재 슬라이드 콘텐츠 너비에 맞췄다. 내부 `PromotionCarouselFrame`이 Carousel의 activeIndex와 콘텐츠 ref를 사용하고 ResizeObserver로 문구·폰트·컨테이너 변경을 반영한다. 좌우 32px 버튼과 콘텐츠 사이 간격은 각각 35px, 외곽 여백은 각각 8px다. 콘텐츠는 max-content 너비·중앙 정렬이며 배너의 inline-size 컨테이너 기준으로 사용 가능한 폭을 제한한다. 슬라이드 overflow를 숨겨 너비 변경 후 인접 문구가 비치는 것을 막는다. PC·375px·320px 모바일에서 좌우 35px 간격과 중앙 오차 0.01px 미만을 브라우저로 확인했다. 타입 검사·변경 파일 ESLint·Panda 생성을 통과했다.

2026-10-16 데모·Nav 검증(Codex): 타입 검사·변경 파일 ESLint·Prettier·Panda 생성·Storybook 빌드 통과. 브라우저에서 `PromotionNavigation` play로 4개 슬라이드의 정방향 순환·첫 항목에서 이전 이동·버튼 종류별 row/column 배치를 확인했다. 별도로 375px 모바일 기본 슬라이드의 문구와 좌우 버튼 표시를 확인했다.

2026-10-16 Carousel 구성은 같은 폴더의 내부 `HeaderPromotionCarousel`로 분리했다. 이 컴포넌트가 뷰포트·슬라이드 스타일과 4개 콘텐츠·순환 설정을 소유하며, `HeaderPromotionBanner`는 외곽 레이아웃과 `buttonType` 전달만 담당한다. 분리 과정에서 DOM·슬라이드 개수·동작·스타일은 유지했다.

2026-10-16 배너 콘텐츠는 `headerPromotionData.ts`의 서로 다른 데모 문구 4개를 순회해 렌더링한다. 각 항목은 id·message·href·buttonType을 가지며 `HeaderPromotionCarousel`의 `items` prop으로 교체할 수 있다. 슬라이드는 너비 100%·중앙 정렬이며 50px 배너 안에서 하나씩 표시한다. `loop`·snap 전환(`freeMode={false}`)을 사용하고 스크롤바는 숨긴다. 공통 `CarouselControls`를 배너 양 끝에 32px 버튼·24px 흰색 화살표로 배치한다. 공통 컨트롤은 `className`을 받고 순환 모드에서는 항목이 2개 이상일 때 양쪽 버튼을 활성화한다. 자동 재생은 설정하지 않는다.

2026-10-16 배너 외곽은 `HStack as="aside"`로 표현한다. 기본 가로 배치·세로 중앙 정렬을 사용하고 높이·간격·배경은 JSX 스타일 props로 지정한다. 흰색 글자의 기존 `&&` 명시도는 `css` prop으로 유지한다.

2026-10-16 구성 분리: `HeaderPromotionBanner`는 aside와 배너 외곽 스타일을 담당하고, 같은 폴더의 내부 구성 `HeaderPromotionContent`는 안내 문구·상세 링크·버튼 종류별 배치를 담당한다. `details`는 `HStack`·gap 4·“자세히 보기”, `memberBenefits`는 `VStack`·gap 0·“회원 혜택 자세히 보기”를 선택한다. 기본 배너는 데이터의 버튼 종류를 사용하고 배너의 선택적 `buttonType` prop으로 전체 슬라이드를 덮어쓸 수 있다. 플랫폼과 무관한 계약이며 Typography·링크 색상은 유지한다.

`SiteHeader`는 PC와 모바일 모두 같은 데모 데이터를 표시한다. 배너는 50px 높이를 유지하고 Carousel 내부 프레임은 현재 콘텐츠 너비에 맞춰 좌우 8px 여백을 사용한다. 모바일 안내와 링크는 12px Typography를 사용한다. 안내 문구와 경로는 데이터에서 받고 링크 문구와 가로·세로 배치는 버튼 종류에 따른다. 데모 링크는 모두 기존 `/products` 경로를 사용한다.

사용자 제공 이미지와 Figma 노드 `362:44160`을 구현 요청의 출처로 기록한다. Figma 연결은 재인증 오류로 상세 조회하지 못했으며, 첨부 이미지와 기존 스타일 기준으로 구현했다. 320px·375px Storybook 모바일 배너에서 가로 넘침 없음과 50px 높이를 확인했고, PC에서 row 방향·16px 간격·50px 높이를 확인했다. TypeScript 검사, 변경 파일 ESLint와 Panda 생성을 통과했다. Figma 원본 수치와의 일치 검증은 수행하지 않았다.

## 고객센터 메인 (2026-10-16)

### 고객센터 사이드 내비게이션 갱신 (2026-10-20)

`SideNavigation`의 `support` 모드는 Figma `1241:78801`을 따른다. 190px 너비에서 28px 제목과 메뉴 사이를 40px 띄우고, 그룹 사이 구분선 없이 20px medium 메뉴를 24px 간격으로 나열한다. 현재 경로의 항목만 검은 글자와 2px 아래 선을 쓰고 나머지는 `#4d4d4d` 색상이다. 메뉴 행은 비활성 42px·활성 44px 높이이며 모바일에서는 기존처럼 숨긴다. `CustomerCenterLayout`은 1200px 외곽과 좌우 34px 패딩을 유지하면서 사이드 열 190px·본문과의 간격 98px로 Figma의 844px 본문 열에 맞춘다. 출처는 작업 트리의 `src/components/common/organisms/Navigation/SideNavigation/SideNavigation.tsx`, `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`, `src/stories/components/common/organisms/Navigation/SideNavigation/SideNavigation.stories.tsx`와 Figma 노드 `1241:78795`, `1241:78801`이다. Panda 생성·타입 검사·ESLint·Storybook 빌드와 `/support`, `/support/faq`의 활성 항목 표시를 확인했다.

고객센터 공통 본문 프레임은 데스크톱에서 최대 1200px 폭과 좌우 34px 패딩을 사용한다. 모바일에서는 바깥 페이지의 16px 여백을 그대로 사용한다. 출처는 작업 트리의 `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`다.

`CustomerCenterLayout`은 고객센터 메인과 하위 화면이 공통으로 쓰는 Breadcrumb, 페이지별 제목·설명 영역, 좌측 메뉴, 본문 배치를 소유한다. 페이지마다 breadcrumb 경로와 활성 메뉴를 전달하므로 `/support`와 `/support/faq`는 독립 라우트로 유지된다. `Breadcrumb`은 기존 공통 molecule을 재사용한다. 최신 고객센터 메인 Figma `1322:125606`(웹)·`1368:128720`(모바일)은 설명 아래 고객상담실·온라인 스토어 연락처 카드만 보여준다. `SupportContacts`는 카드를 세로로 배치하고, 각 `SupportContactCard`는 문의 설명·현재 운영 전화번호·운영시간·점심시간을 표시한다. 카드 배경은 `black.10`이며 외곽선을 추가하지 않는다. 웹 카드는 좌우 배치, 모바일 카드는 세로 배치로 전환한다. 기존 공통 Typography의 heading8(웹 22px·모바일 16px)을 쓰고 전화 링크 밑줄은 모바일에서만 보인다. 연락처와 운영시간 묶음 사이 간격은 웹 52px·모바일 32px이다. 공지·FAQ는 메인에서 제거해도 각각 독립 라우트와 기존 페이지 구성을 유지한다. PC·모바일 Customer Center route story는 카드 제목·전화번호·운영시간 및 메인에서 공지/FAQ teaser가 없는 상태를 검사한다. 화면 설명·카드 간격은 Panda JSX props를 사용한다. 출처는 작업 트리의 `src/components/features/support/SupportPage.tsx`, `SupportContacts.tsx`, `SupportContactCard.tsx`, `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`, `src/stories/features/support/SupportPages.stories.tsx`, `SupportPages.CustomerCenter.Mobile.stories.tsx`와 Figma 노드 `1322:125606`, `1368:128720`이다.
고객센터 메인의 최신 PC·모바일 구성은 설명 아래 연락처 카드 두 개만 표시한다. 공지사항/FAQ 미리보기와 운영시간·전화 아이콘은 이 메인 시안에 없으므로 넣지 않으며, 각 공지·FAQ 페이지는 독립 라우트로 유지한다. 카드 배경은 `black.10`이며 얇은 외곽선을 추가하지 않는다. PC·모바일 Customer Center route story는 카드 정보와 메인에서 공지/FAQ가 빠진 상태를 검사한다.

## FAQ (2026-10-16)

FAQ 카테고리 선택은 현재 공통 `FilterTabs`의 `fill` variant를 사용한다. `FaqCategoryNav`는 카테고리 데이터와 선택 변경만 전달하며 탭 CSS를 소유하지 않는다. 출처는 작업 트리의 `src/components/common/atoms/FilterTabs/FilterTabs.tsx`, `src/components/common/molecules/Faq/FaqCategoryNav.tsx`와 Figma 노드 `1056:42189`다.

`SearchField` 안의 `TextInput`은 포커스 시 별도 outline을 표시하지 않고 검색창의 기존 테두리만 유지한다. 출처는 작업 트리의 `src/components/common/molecules/SearchField/SearchField.tsx`다.

FAQ 검색 영역은 공통 molecule `SearchField`를 사용한다. 입력값과 검색 동작을 호출자가 전달하며, 검색창은 데스크톱에서 돋보기를 오른쪽에, 모바일에서 왼쪽에 배치한다. `FaqControls`는 검색창 최대 폭 590px과 주변 간격만 소유한다. 출처는 작업 트리의 `src/components/common/molecules/SearchField/SearchField.tsx`, `src/components/common/molecules/Faq/FaqControls.tsx`, `src/stories/components/common/molecules/SearchField/SearchField.stories.tsx`다.

`FaqList`의 섹션 상단선과 답변 배경·패딩·줄바꿈·문단 여백은 Panda Box 속성으로 표현한다. Accordion이 클래스만 받는 항목 경계선·질문 버튼 상태·아이콘 크기만 컴포넌트 내부 CSS에 남긴다. 출처는 작업 트리의 `src/components/common/organisms/Faq/FaqList.tsx`다.

`FaqPage`는 별도 URL을 유지하면서 `CustomerCenterLayout`의 공통 breadcrumb·페이지 제목·사이드 메뉴를 사용한다. PC에서는 첫 질문을 열고 모바일에서는 닫아 둔다. 검색은 질문과 답변을 함께 필터링하고 카테고리 탭은 Figma의 8개 항목을 사용한다. 처음 10개를 표시하며 답변과 검색 데이터는 화면 시안용 정적 데이터다. 고객센터 메인에는 FAQ teaser를 표시하지 않는다. 간격·패딩·정렬은 Panda JSX props, 검색 필드·밑줄 탭·아코디언 경계처럼 세부 시각 규칙은 컴포넌트의 Panda CSS로 표현한다. 출처는 작업 트리의 `src/components/features/faq/FaqPage.tsx`, `src/components/features/faq/faq.data.ts`, `src/components/common/molecules/Faq/FaqControls.tsx`, `src/components/common/organisms/Faq/FaqList.tsx`, `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`와 Figma 노드 `991:23024`, `991:23094`, `999:5639`이다.

## 공지사항·1:1 문의 (2026-10-16)

`InquiryPage` 제목 아래 구분선은 웹에서 `black.100`, 모바일에서 `black.20`으로 표시한다. 두 화면 모두 높이는 2px이다.

1:1 문의의 `InquiryCautions`는 펼쳤을 때만 제목 아래 구분선을 추가하고, 닫혔을 때는 바깥 위·아래 선만 표시한다. 제목은 좌우 16px, 목록은 상하 24px의 간격을 사용하며 화살표 아이콘은 subtle 텍스트 색상 토큰을 따른다. 공통 `Accordion` 동작은 유지한다. 문의 접수완료 상태는 `SupportPages.stories.tsx`의 데스크톱 `InquiryPendingDesktop`과 모바일 `InquiryPendingMobile375`로 확인할 수 있다. 출처는 작업 트리의 `src/components/features/support/InquiryCautions.tsx`, `src/stories/features/support/SupportPages.stories.tsx`와 사용자 제공 화면 이미지다.

`/support/after-sales`는 Figma 모바일 `803:25138`, `897:48598`, `803:25411`과 PC `1066:57459`, `1066:59817`, `1066:60232`에 따라 배송 안내·반품 주의사항·상품 반품 안내를 모두 선택할 수 있게 표시한다. 공통 `CustomerCenterLayout`의 제목 영역과 Base UI Tabs 기반 `SupportTabs`를 재사용한다. 세 탭의 번호 목록·불릿·문구는 각 시안을 따른다. 출처는 작업 트리의 `src/components/features/support/ShippingReturnsPage.tsx`, `src/components/common/molecules/SupportTabs/SupportTabs.tsx`, `src/stories/features/support/SupportPages.stories.tsx`와 해당 Figma 노드다.

반품 주의사항의 불릿은 표시 기호와 본문을 별도 가로 요소로 배치한다. 본문의 `<br>` 뒤에 오는 `(ex. …)`와 배송비 하위 `-` 설명은 기호 아래로 되돌아가지 않고 같은 항목의 텍스트 시작선에 맞춰진다. 출처는 작업 트리의 `src/components/features/support/ShippingReturnsPage.tsx`와 사용자 제공 비교 이미지다.

`/support/store`는 Figma 모바일 `1079:49652`와 PC `1066:48028`의 서울·인천·경기 탭, 매장 정보 행, 길 찾기 펼침 상태를 사용한다. 지도는 Figma 원본 PNG를 프로젝트 자산으로 보관해 프리뷰 영역에 표시한다. 서울은 시안의 세 매장, 경기는 금촌 매장을 사용하며 인천 목록은 제공된 자료에 없어 빈 상태로 둔다. 구현과 데이터는 `src/components/features/store-finder/`에 둔다. `/support/teamwear`는 모바일 `803:25048`의 온라인·오프라인 고객센터 카드, 운영시간, 안내문을 표시한다. 두 페이지도 공통 고객센터 레이아웃과 제목을 사용한다. 출처는 작업 트리의 `src/components/features/store-finder/`, `src/components/features/teamwear/TeamwearPage.tsx`, `public/images/store-finder/map-preview.png`와 해당 Figma 노드다.

`/support/care`는 Figma 모바일 `806:25575`, `806:25793`과 PC `1066:57895`, `1066:61095`의 신발·의류/용품 탭을 제공한다. 각 번호 제목과 안내 문구를 `care.data.ts`에 두고 공통 `SupportTabs`와 `CustomerCenterLayout`을 재사용한다. `/support/terms`도 같은 고객센터 레이아웃으로 옮겨 이용 약관·개인정보 처리방침 탭, 시행일 선택 목록, 시안의 약관 내용 자리표시자와 개인정보 처리방침 버전 정보를 표시한다. Figma 노드는 모바일 `806:25898`, `897:49060`, PC `1066:58331`이다. 실제 확정 약관 본문과 시행일별 데이터는 시안에서 제공되지 않았다. `/support/member-benefits`의 좌측 메뉴와 페이지 제목 영역도 `CustomerCenterLayout`으로 통일했다. 출처는 작업 트리의 `src/components/features/care-guide/`, `src/components/features/terms/TermsPage.tsx`, `src/components/features/support/SupportExperiencePage.tsx`, `src/components/features/support/support.navigation.ts`와 해당 Figma 노드다.

공통 푸터의 세탁 및 손질 방법 링크도 신규 `/support/care` 경로로 연결한다. 출처는 작업 트리의 `src/components/common/organisms/Layout/SiteFooter/footerData.ts`다.

공지사항 목록은 첫 행 위에 `black.20` 1px Divider를 두고, 펼친 행은 제목과 내용 사이에도 같은 구분선을 둔다. 출처는 작업 트리의 `src/components/features/notices/NoticesPage.tsx`다.

공지사항 목록은 PC 제목 아래 `black.100` 2px Divider, 각 60px 행 아래 `black.20` 1px Divider를 사용한다. 모바일에서는 상단의 진한 선을 숨기고 56px 행마다 회색 구분선을 둔다. 제목·날짜는 각각 화면 크기에 맞는 Typography variant와 tone을 사용하며, 더보기는 표시 페이지/전체 페이지를 함께 보여준다. 출처는 작업 트리의 `src/components/features/notices/NoticesPage.tsx`와 Figma 노드 `1056:42533`, `991:23590`이다.

문의 등록 화면은 `CustomerCenterLayout`에 전달한 1:1 문의등록 제목을 PC·모바일에서 표시한다. Breadcrumb과 좌측 메뉴도 함께 유지한다. 출처는 작업 트리의 `src/components/features/support/InquiryNewPage.tsx`와 `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`다.

문의 등록의 문의 유형·상세 유형 선택창은 공통 `Dropdown`을 사용한다. 두 선택창은 필수 라벨을 내부에 표시하고 PC 2열(열 간격 8px)·모바일 1열(행 간격 16px)로 배치한다. 문의 유형 묶음과 제목·내용 입력 묶음 사이는 PC·모바일 모두 16px이다. 초기값은 비워 필수 선택 placeholder를 표시한다. 출처는 작업 트리의 `src/components/features/support/InquiryCategoryFields.tsx`, `InquiryNewPage.tsx`와 `src/components/common/atoms/Dropdown/Dropdown.tsx`다.

답변된 1:1 문의 행은 공통 `Accordion`으로 답변을 접고 펼친다. 처음에는 답변을 표시하고, 기존 Q/A 행·상태 배지·PC/모바일 간격을 유지한다. 미답변 행은 펼칠 내용이 없으므로 정적 행으로 표시한다. 출처는 작업 트리의 `src/components/features/support/InquiryPage.tsx`와 `src/components/common/atoms/Accordion/Accordion.tsx`다.

`/support/notices`, `/support/notices/[id]`, `/support/inquiries`, `/support/inquiries/new`는 각각 독립 라우트이며 `CustomerCenterLayout`의 breadcrumb·페이지 제목·사이드 메뉴를 재사용한다. 공지사항 목록은 PC Figma처럼 행을 펼치는 방식으로, 기존 상세 경로는 모바일 상세 Figma의 행·본문·목록보기 구조로 갱신했다. 1:1 문의는 빈 상태와 접수·답변 상태를 Q/A 구성으로 표현한다. 문의 등록은 분류·제목·내용·첨부·신청인 정보와 취소/등록 액션을 표시하고, 유의사항은 `InquiryCautions`에서 재사용한다. `InquiryCautions`는 공통 `Accordion`을 사용해 처음부터 펼친 상태를 유지하며, 별도 상태·화살표 구현 없이 접고 펼친다. `SupportExperiencePage`에 남아 있던 구형 문의 목록·등록 구현은 제거했다. 공지·문의 본문과 신청인 정보는 시안용 정적 데이터이며 서버 저장 기능은 없다. 출처는 작업 트리의 `src/components/features/notices/NoticesPage.tsx`, `NoticeDetailPage.tsx`, `src/components/features/support/InquiryPage.tsx`, `InquiryNewPage.tsx`, `InquiryCautions.tsx`, `src/components/common/atoms/Accordion/Accordion.tsx`, `SupportExperiencePage.tsx`, `src/stories/features/support/SupportPages.stories.tsx`와 Figma 노드 `885:30279`, `991:23590`, `991:23643`, `932:16817`, `991:28890`, `1003:17104`, `1003:7512`이다.

2026-10-15 메뉴 변경 커밋 전 검증: TypeScript·변경 TSX ESLint·Storybook 정적 빌드·OKF 스테이징 검사 통과. Storybook play의 추가 브라우저 실행은 수행하지 않았다.

`MenuDrawerUtilityLinks`의 아이콘 슬롯은 Flex(span) 24×24px이며 가로 flex-start·세로 center로 16px 아이콘을 배치한다. 텍스트와의 gap은 spacing 2(8px)로 설정해 슬롯 시작부터 텍스트까지 32px를 유지한다.

`MenuDrawerGroups`의 Sale 링크는 빨간색을 링크에서 지정하고 굵기는 자식 Typography의 `weight="medium"`으로 지정한다. 부모 font-weight만 변경하면 body3의 명시적 기본 굵기가 적용되므로 텍스트 API로 제어한다.

`MenuDrawerGroups`의 Accordion 패널은 위쪽 spacing 4(16px), 아래쪽 spacing 6(24px)를 사용한다. Stack 목록은 gap=7(28px)을 사용하고 마진·패딩은 0으로 유지한다.

`MenuDrawerGroups`의 하위 링크 목록은 `Stack as="ul" gap="7"`를 사용하고 목록 마커·기본 패딩·마진을 제거한다. li 의미와 16px 들여쓰기·Sale 색상은 유지하며 링크 간격은 Stack이 소유한다.

`MenuDrawerBackButton`은 IconButton 자체에도 `display: flex`, `alignItems: center`, `justifyContent: flex-start`를 지정해 내부 아이콘·제목이 버튼 왼쪽에 배치되도록 한다. 내부 Flex만 정렬해서는 native button의 자식 배치를 제어할 수 없다.

`MenuDrawerBackButton`은 공통 `IconButton size="auto"`로 아이콘과 제목 전체를 감싼다. local Panda css로 전체 너비·기존 패딩·포커스 표시·투명 hover를 유지하고 내부 Flex가 정렬과 12px 간격을 소유한다. 포커스 ref는 IconButton을 통해 실제 버튼에 전달한다.

`MenuDrawerUtilityLinks`는 Box(nav)·Stack(ul)·styled(Link)·Flex(span) JSX props로 기존 목록·행·아이콘 스타일을 표현한다. 링크 최소 높이는 spacing 9(36px), 목록 gap은 spacing 1(4px), 아이콘 슬롯은 24px이며 safe area를 유지한다. `MenuDrawerBackButton`은 내부 Flex가 정렬·12px 간격을, IconButton과 local css가 패딩·클릭 영역·focus-visible을 소유하며 ref를 native button에 유지한다.

`MenuDrawerNavigation`의 외곽 배치는 Panda `Box` JSX props로 지정하며 상세 33px/기본 48px 하단 여백을 유지한다. 내부 `MenuDrawerBackButton({ label, onBack, buttonRef })`은 뒤로가기 버튼·아이콘·스타일을 소유하고 native button·접근성 이름·ref·클릭 동작을 보존한다.

`MegaMenuAD`는 `styled(Link)`와 Square·VStack·styled.img의 Panda JSX props로 링크·카드·이미지·그라데이션을 표현한다. desktop/mobile presentation에 따라 기존 358px/전체 너비, 패딩·간격·배경과 자식 카드 포커스 표시를 유지하며 Typography의 제목 여백·밑줄은 local css로 지정한다.

`MegaMenuContent({ menu, onClose })`는 PC 메뉴 목록과 광고를 Panda `Grid`로 조합하고 기존 열 너비·간격·최대 너비·상하 여백을 소유한다. `MegaMenuPanel`은 overlay·section 및 Tab 경계 처리를 유지한다.

`MenuDrawerShoppingLinks`의 목록은 `Stack as="ul" gap="0"`로 배치하고 목록 기본 여백·마커를 제거한다. 각 링크/버튼의 가로 정렬과 `py: 4`는 행 스타일에 남겨 기존 클릭 영역을 유지한다.

`MenuDrawerShoppingLinks`는 Best·카테고리·런칭캘린더를 순서가 있는 하나의 목록으로 만든다. `type: 'link' | 'category'`로 이동 링크와 상세 메뉴 버튼을 구분하고 제목·화살표 렌더링을 공유한다. Best는 화살표 없이, 카테고리와 런칭캘린더는 화살표를 표시하며 기존 경로·포커스용 data 속성을 유지한다.

`MenuDrawerShoppingLinks({ menus, onSelectMenu, onNavigate })`는 기본 쇼핑 메뉴의 nav·목록·행 스타일을 소유한다. `MenuDrawerBase`는 이 목록과 광고를 `Stack gap="56px"`로 배치한다. 링크 경로·버튼의 포커스 복귀용 data 속성·콜백은 유지한다.

`MenuDrawerBase({ menus, onSelectMenu, onNavigate })`는 기본 쇼핑 메뉴와 모바일 광고를 소유하며 `<Stack gap="56px">`으로 두 영역의 간격을 정한다. 광고의 개별 margin-top은 사용하지 않는다. `MenuDrawerNavigation`은 기본/상세 분기와 외곽 패딩, 상세 뒤로가기를 유지한다.

## 상품 가격 할인 표시

`ProductPrice`의 `price`는 현재 판매가이며 선택적인 `originalPrice`가 판매가보다 크고 판매가가 0 이상이면 할인 표시를 사용한다. 정상가는 위쪽에 회색 취소선(`del`)으로, 반올림한 정수 할인율은 아래 판매가 왼쪽에 `red80` 색으로 표시한다. 할인 정보가 없거나 정상가와 판매가가 같으면 기존 판매가만 표시한다. 가격 Typography의 PC·모바일 크기와 원 단위 강조를 유지한다. `ProductCard`와 hover 미리보기는 `ProductDetails` → `ProductDetailsIdentity` → `ProductPrice`로 `originalPrice`를 전달한다. 목 상품 `shoe-3`(Daily Motion 3)은 정상가 290,000원·판매가 232,000원의 20% 할인 예시이며, 가격 필터와 정렬은 기존 판매가 `price`를 사용한다. `Molecules/Product Card`의 Discounted 스토리에서도 확인할 수 있다.

`Molecules/Product Price` 스토리에서 일반가·20% 할인(290,000원 → 232,000원)·모바일 할인·동일 가격을 확인할 수 있다.

커밋 전 검증(Codex): 타입 검사, 임시 생성 산출물을 제외한 전체 린트(`npm run lint -- --ignore-pattern ".tmp-*/**"`), 변경 소스 Prettier 검사, Next.js production build·Storybook build와 기존 주문 합계 테스트 3개를 통과했다. 이번 커밋 작업에서 브라우저 상호작용 검증은 실행하지 않았다.

## 상품 카드 상품명 말줄임

ProductDetails의 상품명·성별·가격을 담는 내부 VStack은 w=100%, minW=0으로 카드 너비 안에 제한한다. 부모의 alignItems=flex-start 아래에서 내부 묶음이 긴 상품명의 내용 너비로 확장되면 ProductName의 truncate가 있어도 옆 카드와 겹친다. ProductName의 기존 한 줄 말줄임 스타일을 유지하고 부모 너비를 제한해 HOME 베스트셀러를 포함한 상품 카드에서 적용되도록 한다.

2026-10-15 Codex 검증: HOME의 긴 상품명 너비가 667px에서 카드와 같은 218px로 제한되고 text-overflow=ellipsis, overflow=hidden이 적용되는 것을 브라우저 DOM과 화면으로 확인했다. 변경 파일 ESLint와 TypeScript 검사가 통과했다.

## Components·Features JSX 스타일 점검 (2026-10-15)

`FindAccountContent`는 제목·설명·인증번호 안내·버튼·상태 메시지의 일회성 간격을 `Stack`과 `Box`의 Panda JSX 속성으로 배치한다. 한 자식만 감싸던 필드 `Stack` 두 개는 제거했다. 글자 색상은 기존과 같은 `Typography` tone(`tertiary`, `red80`)을 사용한다. 두 인증 버튼은 공통 `Button`의 기본 `size="tall"`을 사용하며 별도 `density="auto"`로 높이를 덮어쓰지 않는다. 입력값·검증·인증번호 요청/확인 콜백은 변경하지 않았다. 출처는 작업 트리의 `src/components/features/find-account/FindAccountContent.tsx`다.

아이디·비밀번호 찾기 화면은 Figma 모바일 `957:29176`과 PC `957:29231` 기준으로 PC 콘텐츠 폭 500px·상단 96px·제목 28px, 모바일 좌우 16px·상단 40px·제목 22px을 사용한다. 제목과 필드 사이 간격은 PC 40px·모바일 32px, 두 필드는 16px 간격이다. 제목에는 `web="heading7" mo="heading5"`를 사용하며 인증번호 요청 후에는 하나의 입력 영역만 렌더링한다. 출처는 작업 트리의 `src/components/features/find-account/FindAccountContent.tsx`와 해당 Figma 노드다.

로그인·회원가입·계정 찾기·잠금 해제·휴대폰/본인 인증 화면의 `Button`과 `ButtonLink`는 공통 기본 크기가 `tall`이므로 중복 `size="tall"`을 제거했다. `short` 등 별도 크기를 지정한 호출은 유지하며, 버튼 높이·CTA1 글자·기존 동작은 변경하지 않는다. 출처는 작업 트리의 `src/components/common/atoms/Button/Button.tsx`, 관련 feature 파일들이다.

휴대폰 인증의 알뜰폰 사업자 안내는 사업자 목록만 `ModalDialog` 본문에 두고 확인 버튼을 `footer`에 전달한다. 긴 목록은 본문에서 스크롤되며 공통 푸터가 확인 버튼을 데스크톱 160px·모바일 전체 너비로 배치한다. 출처는 작업 트리의 `src/components/features/phone-verification/PhoneVerificationContent.tsx`, `src/components/common/molecules/ModalDialog/ModalDialogFooter.tsx`다.

공통 `ModalDialogFooter`는 직계 버튼 높이를 40px로 지정한다. 데스크톱 버튼 너비 160px과 모바일 전체 너비는 유지한다. 출처는 작업 트리의 `src/components/common/molecules/ModalDialog/ModalDialogFooter.tsx`다.

계정 잠금 안내 모달의 확인 동작은 공통 `ModalDialog`의 `footer` 슬롯으로 구성한다. 본문은 안내 문구만 담당하고 푸터가 버튼의 크기·정렬을 맡는다. 출처는 작업 트리의 `src/components/features/account-locked/AccountLockedContent.tsx`다.

`IdConfirmationModal`은 안내 문단 간격과 두 버튼의 너비를 Panda `Box`·`Stack` 속성으로 표현한다. 기존 8px 기본 Stack 간격과 문단의 20px·24px 여백을 유지한다. PC 버튼은 각각 160px이며 두 버튼을 함께 가운데 정렬하고 모바일에서는 전체 너비로 표시한다. 모달 폭은 공통 `ModalDialog`의 `md`(최대 568px)를 사용하고, 모바일은 공통 fullscreen 규칙을 따른다. 이름은 `userName` prop으로 받아 표시하며 값이 없으면 임의의 이름을 넣지 않는다. 제목은 플랫폼에 따라 문자열 하나를 선택하고, 공통 `ModalDialogHeader`가 `body3` 16px로 렌더링한다. 출처는 작업 트리의 `src/components/features/find-account/IdConfirmationModal.tsx`, `src/stories/features/find-account/IdConfirmationModal.stories.tsx`다.

아이디 확인 모달은 모바일 Figma `957:29520`에 맞춰 버튼 두 개를 본문의 설명 아래 8px 간격으로 배치하고, 웹에서는 같은 버튼을 공통 `ModalDialog` 푸터에 둔다. 모바일 버튼은 `short` 높이 40px·CTA2 14px과 전체 너비를 사용한다. 이름·이메일·설명 사이 모바일 간격은 각각 24px·52px이며 PC의 기존 푸터 배치는 유지한다. 출처는 작업 트리의 `src/components/features/find-account/IdConfirmationModal.tsx`와 해당 Figma 노드다.

지정 범위는 `src/components/common/`와 `src/components/features/`다. 311개 TSX에서 구조·상태·상호작용·타입 스케일을 검색하고, Panda JSX에 직접 연결된 스타일 사용 122곳을 대조했다. 48개 파일의 일회성 선언 66개를 JSX 스타일 props로 이전했다. 기존 스테이징된 메뉴·FAQ·Typography 작업은 보존했으며 새 공개 컴포넌트나 API는 추가하지 않았다. 이 점검은 모든 기능의 개별 수동 검증 완료를 의미하지 않는다.

| 분류 | 관찰과 반영                                                                                                                                            | 보존·유지 기준                                                                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 개선 | `MenuDrawerHeader`의 header 클래스 → HStack의 `justifyContent`, `minH`, `flexShrink`, `px`, `borderBottom`                                             | `px="4"` = 1rem = 16px, 58px 최소 높이, 닫기 ref와 인증 링크 콜백 유지                                                                                     |
| 개선 | Footer의 프레임·그리드·브랜드·소셜·링크 목록, BottomSheet의 프레임·헤더, HeroCopy·InquiryBoard·Catalog의 단일 사용 클래스 → 기존 Panda JSX props       | DOM·랜드마크·링크·포털·내부 스크롤과 PC/모바일 조건 유지. FooterLegalLinks의 공유 row와 하위 타입 선택자, FooterNavigationWeb의 nth-child 배치는 유지      |
| 개선 | 로그인·계정 복구·가입·상품·런클럽·지원·팀웨어의 단일 사용 배치 → Box/Stack/Grid/Flex 등의 props                                                        | 지역 상태·URL·콜백·필터·데이터 소유자와 레이아웃 조합 API 유지. 일치하는 spacing/sizes 토큰만 사용하며 58px 등 대응 토큰이 없는 값과 복합 값은 유지        |
| 개선 | AccountUnlockCompletePage의 content, FindAccountContent의 fields 간격을 `gap="2"`로 명시                                                               | 기존 css의 gap 16px은 Stack 기본 gap 8px 클래스에 덮여 실제로는 8px이었다. 선언을 그대로 props로 옮기면 16px로 달라져, 브라우저에서 확인한 기존 8px을 유지 |
| 유지 | MenuDrawer의 Frame/Header/Navigation/Groups/UtilityLinks, SiteHeader의 Container/Frame/Content, 로그인·checkout·catalog의 feature-local Layout/Content | 작은 부품은 이미 구조·반응형·표시 책임을 소유한다. 추가 Wrapper나 context, 공용 atom 승격 없이 유지                                                        |
| 유지 | 공유 스타일·recipe, 상품 옵션 상태 선택자, FAQ/리뷰/지원의 하위 선택자, CSS 변수 override, IconButton·Next Link에 전달하는 클래스                      | 네이티브 요소·외부 컴포넌트에는 Panda 스타일 props를 전달하지 않는다. 타이포그래피·아이콘 glyph·동적 스타일을 단순 배치 변환에 섞지 않는다                 |

Typography의 검색 제목 heading9, 메뉴 navigationHeading/navigationHeadingKr, 로그인 loginTitle, 상품 productTitle/productPrice, 런클럽 sessionTitle 등 기존 variant 호출은 유지했다. 직접 타입 선언이 남은 Cart, RunClubSessionNotes/Guide, FooterLegalLinks 등은 부모의 font-family·굵기·행간 상속과 모바일 값을 확인한 후 semantic variant로 이전할 후속 후보다. 크기 하나만 맞춰 body4/body5로 치환하거나 새로운 레이아웃 props에 타입 선언을 숨기지 않았다.

Base UI 공식 전체 [카탈로그](https://base-ui.com/react/overview/quick-start)와 설치된 1.8.0의 공개 exports를 대조했다. Accordion/Collapsible, Drawer/Dialog, Checkbox/Checkbox Group, Radio/Radio Group, Toggle/Toggle Group, Select, Number Field, Slider, Progress, Separator, Button, Field/Fieldset/Form/Input은 기존 공통 래퍼와 네이티브 계약을 유지한다. Navigation Menu/Menu/Menubar는 SiteHeader의 사용자 정의 키보드 탐색, Scroll Area는 Carousel·필터의 측정/스크롤 동작, Alert Dialog는 문의·리뷰 취소 confirm의 후속 후보이며 모두 설치 버전에서 지원하고 업그레이드는 불필요하다. Autocomplete/Combobox/OTP Field/Context Menu/Popover/Preview Card/Switch/Tabs/Toast/Toolbar/Tooltip/Meter/Avatar도 가용성을 확인했으나 새 전환을 정당화하는 독립적인 동작 근거가 없어 도입하지 않았다. 정적 링크를 명령 메뉴나 탭으로 바꾸지 않았다.

구조 후속 후보는 CartPage의 행·합계·추천 영역과 StoreFinderPage의 검색·종류 탐색·결과 영역이다. 추출한다면 같은 feature 폴더에서 준비된 행/합계 또는 필터 값과 명시적인 콜백을 받고, Page가 수량·삭제·필터 상태를 계속 소유해야 한다. 기존 표/폼/링크 의미와 모든 PC/모바일 값을 확인해야 하므로 이번 JSX 스타일 이전과 함께 일괄 추출하지 않았다.

검증: 최종 `npm run panda`(build의 prebuild 포함), `npm run typecheck`, `npm run build`, `npm run lint -- --ignore-pattern '.tmp*/**'`, `npm run okf:check`와 전체 작업 트리 `pendingDocs(false)` 매핑 검사를 통과했다. lint는 기존 임시 Storybook 산출물을 제외한 결과다. 스토리 파일을 추가·변경하지 않아 Storybook 정적 빌드는 다시 실행하지 않았다.

브라우저에서 변경 전후 27개 대표 스토리의 주요 CSS 속성을 비교했고 두 Stack 간격 차이를 수정한 뒤 기존 8px과 일치함을 확인했다. 푸터·로그인·런클럽·MainSection·메뉴·EmptyState·Pagination·ColorFilter·바텀시트·필터·HeroCopy·InquiryBoard·상품 모바일·가입·약관의 21개 스토리는 기록한 요소 크기도 일치했다. 일부 PC 상품·계정 화면의 텍스트 너비는 글꼴 로딩 시점에 차이가 있어 전체 치수 일치를 주장하지 않는다. 별도로 375px 메뉴의 58px 헤더·16px 좌우 여백, Men 전환·단일 Accordion·뒤로가기 포커스·Escape 후 열기 버튼 포커스, 모바일 로그인 흐름의 성공 안내, 비밀번호 재설정 MobileError의 오류 표시, 모바일 푸터의 scrollWidth 375px을 확인했다. 모든 라우트와 Base UI 후속 후보의 동작 검증을 수행한 것은 아니다.

## MenuDrawer 상세 그룹

`MenuDrawerGroups({ columns, onNavigate })`는 MenuDrawer 폴더 내부에서 상세 카테고리의 Accordion·하위 링크·펼침 표시 스타일을 소유한다. 탐색 프레임·뒤로가기와 광고는 `MenuDrawerNavigation`, 선택 상태·포커스 정책은 `MenuDrawer`가 유지한다. 선택 메뉴 ID를 key로 사용해 메뉴 변경 시 첫 그룹의 기본 열림을 초기화한다.

`HeaderAuthLink`의 로그인·구분선·회원가입 사이 간격은 PC에서 Panda spacing `1.5`, `.platform-mobile` 환경에서 `2px`이다.

`MenuDrawerHeader`의 닫기 버튼은 공통 `IconButton`을 사용하며 현재 버튼과 아이콘 크기는 18px이다. 접근성 이름과 기존 포커스 표시를 유지한다. `IconButtonProps`는 `ComponentPropsWithRef<'button'>`을 기반으로 React 19의 ref prop을 내부 Base UI 버튼에 전달한다.

## 코드 배치

| 위치                               | 책임                                           |
| ---------------------------------- | ---------------------------------------------- |
| `src/app/`                         | URL별 페이지와 루트 레이아웃                   |
| `src/lib/`                         | 기기 판별, 이름 검증, 인증 타이머 등 공용 로직 |
| `src/components/features/`         | 기능별 화면, UI 조합과 정책·정적 콘텐츠        |
| `src/components/common/atoms/`     | 기본 UI 요소                                   |
| `src/components/common/molecules/` | 기본 요소를 조합한 UI                          |
| `src/components/common/organisms/` | 화면 영역 단위 UI                              |
| `src/components/common/layouts/`   | 공통 페이지 구조                               |
| `src/stories/`                     | Storybook이 탐색하는 스토리                    |

주문/결제 화면(`src/components/features/checkout/`)은 `Checkbox`·`Button`·`Typography`·`StepIndicator` 등을 조합한 목 화면이며 실제 결제와 연동하지 않는다. 모바일 장바구니·주문/결제는 Figma `962:8877`, `1108:12627`의 375px 시안을 기준으로 16px 좌우 여백, 상품 카드, 배송지 정보, 3열 결제 수단, 하단 주문·결제 버튼을 구성한다. 상품 이미지는 Figma 미리보기 목 자산을 `public/images/cart/`에 저장하고, 카카오페이 로고는 `public/images/checkout/`에 저장했다. 다른 상품 항목은 카탈로그 이미지로 표시한다.

`CarouselViewport`는 `Children.toArray`로 정규화한 슬라이드 목록을 기준으로 첫·마지막 슬라이드 여백을 정하므로 `null` 자식은 슬라이드로 세지 않는다.

2026-10-16 Carousel 내부 분리: `Carousel.tsx`는 상태·Swiper 등록·이동 콜백·Provider를 담당한다. `CarouselContext.ts`는 내부 Context와 `useCarousel`을 제공하고, `CarouselViewport.tsx`는 Swiper·슬라이드 여백·SimpleBar 위치 동기화를 담당한다. `CarouselScrollbar.tsx`는 전달받은 ref·콜백·측정값으로 모바일 스크롤바를 렌더링한다. `CarouselPagination.tsx`와 `CarouselControls.tsx`는 각각 선택 표시·이동 버튼과 해당 Panda 스타일을 소유한다. 기존 `Carousel.tsx` 경로에서 Viewport·Pagination·Controls와 공개 props 타입을 재export하므로 호출자 import는 유지한다. 분리 과정에서는 기존 DOM·여백·전환·reduced-motion 동작을 유지한다. 표시 크기는 위 props 계약에 따라 변경할 수 있으며, Controls는 순환 모드에서 항목이 2개 이상이면 양쪽 이동 버튼을 활성화한다.

Carousel 분리 검증(Codex, 2026-10-16): 타입 검사·해당 폴더 ESLint·Prettier·Panda 생성·Storybook 빌드 통과. 기존 배너 `PromotionNavigation` play에서 정방향 순환·역방향 이동·버튼 종류별 배치를 확인했고, `MobilePeek`에서 슬라이드 5개와 SimpleBar 수평 스크롤바 렌더링을 확인했다. 모바일 스크롤바 드래그와 페이지네이션 선택의 추가 브라우저 검증은 수행하지 않았다.

공통 UI로 올리기 전에 기존 컴포넌트를 검색한다. 여러 기능에 공통으로 적용되는 의미·인터랙션 계약이 있을 때 재사용 컴포넌트로 추출한다. 자세한 검토 절차는 `.codex/skills/component-reusability/SKILL.md`에 있다.

## 재사용 점검 (2026-10-14)

점검 범위는 `src/components/features/`와 `src/components/common/`다. 관련 스토리와 프레임워크·패키지 안내는 검증 근거로 확인했다. 아래는 패턴 검색과 대표 구현 검토 결과이며 모든 화면의 수동 검증 완료를 의미하지 않는다.

### 반영한 개선

- `SegmentedControl`에 읽기 전용 옵션 배열, `unstyled`, `itemClassName(option, selected)`를 추가했다. 기본 버튼 모양은 유지하고, `unstyled`에서는 호출자가 컨테이너·버튼 모양을 모두 소유한다(`fullWidth` 기본 스타일도 적용하지 않는다). `CouponManager`, `ReviewManager`, `ProductReviews`의 단일 선택 처리와 Base UI `Toggle Group` 조합을 이 컴포넌트로 통합했다. 쿠폰 필터의 가로 스크롤, 리뷰 상태 변경 시 페이지 초기화, 상품 리뷰 필터의 둥근 모양과 기존 Typography를 보존한다.
- 공개 선택값을 JSON 문자열로 인코딩해 Base UI 1.8.0이 빈 문자열을 자동 ID로 취급하는 동작과 충돌하지 않도록 했다. 콜백은 원래 타입의 값을 반환하고 비활성 옵션·빈 선택 배열을 무시한다. 옵션 값은 그룹 안에서 고유해야 한다.
- `ProductDetailSections`는 모든 본문이 보이는 스크롤 이동 메뉴다. `Tabs`의 패널 전환 계약과 달라 `Grid as="nav"`, `aria-current="location"`, 이름이 있는 `article`을 사용한다. 기존 스크롤 감지, 부드러운 이동, sticky 위치, PC 58px·모바일 48px 버튼 높이와 모바일 제목을 보존한다.
- `AppLayout`의 전역 Escape 리스너를 제거했다. 닫기 처리는 기존 Base UI `Drawer`의 `onOpenChange`가 소유한다. Escape 동작은 `MenuDismissal` 스토리로 검증한다.

### 후속 후보와 유지 판단

| 분류      | 관찰한 패턴 → 권장 API                                                                                                                    | 보존할 계약                                                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 추출 후보 | `DesktopNavigation`·`SiteHeader`의 hover/focus/Tab/Escape 수동 제어 → Base UI `Navigation Menu`를 감싼 기존 헤더 내부 조합                | hover 진입, Shift+Tab 이동, 메뉴별 링크 순서, 포커스 복귀, PC 전용 58px 헤더. 설치 버전 지원, 의존성 업그레이드 불필요. 상호작용 회귀 검증 후 전환                       |
| 추출 후보 | `Carousel`의 SimpleBar 기반 스크롤바와 Swiper 위치 동기화 → Base UI `Scroll Area`를 이용한 캐러셀 내부 스크롤 영역                        | 슬라이드와 스크롤바 양방향 동기화, 드래그, 리사이즈, 모바일 스와이프. 설치 버전 지원, 업그레이드 불필요. 단순 태그 교체로 처리하지 않음                                  |
| 추출 후보 | `CheckoutPage`가 상태·목 상품 조회·합계·배송 폼·요약을 모두 소유 → 기능 내부 `CheckoutContent`, `CheckoutSummary`, 순수 주문 행 계산 모듈 | 장바구니의 색상·너비·사이즈·수량 키, 누락 상품 제외, 완료 콜백, required 입력 검증, PC `1fr 360px`/모바일 `1fr`, 간격 60px/40px. 다른 소비자가 없으므로 shared 승격 보류 |
| 유지      | `Select`의 네이티브 select, `TextInput`의 input/textarea, `Fieldset`의 fieldset/legend                                                    | 네이티브 입력·레이블·폼 제출 의미를 유지. Base UI `Select`, `Input`, `Fieldset`, `Form`은 설치 버전에서 지원하지만 현재 동작만으로 교체할 근거 부족                      |
| 유지      | `ModalDialog`·`BottomSheet`·`Accordion`·`Radio`·`Checkbox`·`NumberStepper`·`RangeInput`·`ProgressBar`                                     | 이미 각각 `Dialog`, `Drawer`, `Accordion`, `Radio Group`, `Checkbox`, `Number Field`, `Slider`, `Progress`를 사용. 기능별로 같은 primitive를 직접 재구현하지 않음        |
| 유지      | 실제 값·색상·크기에 따라 바뀌는 CSS 변수와 캐러셀 측정값                                                                                  | 동적 inline style은 정적 Panda 클래스로 일괄 치환하지 않음. 표·목록·폼 의미를 단순 Box로 바꾸지 않음                                                                     |

설치된 `@base-ui/react` 1.8.0의 전체 package exports를 [공식 카탈로그](https://base-ui.com/react/overview/quick-start)와 대조했다. 위 후보 외에 Alert Dialog, Autocomplete, Combobox, Context Menu, Menu, Menubar, Meter, OTP Field, Popover, Preview Card, Separator, Switch, Tabs, Toast, Toolbar, Tooltip, Toggle과 폼 primitives도 가용성을 확인했다. 이번 개선에 필요한 의존성 업그레이드는 없다. 브라우저 `confirm`을 쓰는 문의·리뷰 취소는 Alert Dialog 후보지만 기존 네이티브 확인 동작만으로 신규 공용 모달을 추가하지 않았다.

Typography 검색에서는 페이지·카드·필터 내부에 직접 타입 선언이 남아 있음을 확인했다. 이번 필터 통합은 기존 `body4`·`body5`와 호출자 스타일을 그대로 유지하며 신규 타입 스케일을 추가하지 않는다. 후속 페이지 분해 시에는 크기뿐 아니라 굵기·행간·자간·PC/모바일 값 전체를 비교해야 한다. 기존 `heading7`이나 `sectionHeading`은 모바일 크기·행간이 다르므로 32px 페이지 제목을 무조건 대체하는 용도로 사용하지 않는다.

### 이번 변경 검증

2026-10-14에 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `git diff --check`를 통과했다. 브라우저에서 `CustomPresentation`, `EmptyStringValue`, `MenuDismissal`의 Storybook play 테스트 PASS를 확인했다. 상품 상세는 PC·375px 모바일 화면을 확인하고 PC 리뷰 버튼의 스크롤 이동 후 `aria-current="location"` 표시를 확인했다.

최초 타입 검사는 오래된 `.next/types/validator.ts`가 삭제된 catch-all 페이지를 참조해 실패했으며 Next 빌드로 생성 파일을 갱신한 뒤 재검사는 통과했다. `npm run lint`는 기존 `.tmp*` Storybook 산출물 때문에 실패했고 `npm run lint -- --ignore-pattern '.tmp*/**'`는 통과했다. 임시 산출물 삭제나 ESLint 설정 변경은 하지 않았다. 스테이징하지 않은 작업 트리 기준 OKF 매핑의 누락 문서가 없음을 확인했으며 스테이징 기준 검사를 대신한 것으로 기록하지 않는다.

## 구조 조합 후속 점검 (2026-10-14)

스킬에 추가된 low-level composition 기준으로 같은 두 폴더의 대표 구조를 다시 검토했다. 작은 구조 컴포넌트는 의미·너비·sticky·배치 계약을 소유할 때 추출하며, 공용 Atomic Design 계층을 추가하거나 context를 만드는 근거로 삼지 않는다.

| 책임과 기존 소유자                      | 반영한 컴포넌트·소유 폴더                            | props/slots와 보존한 계약                                                                                                                                                                              |
| --------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SiteHeader`의 sticky 바깥 영역         | `SiteHeaderFrame`, 기존 SiteHeader organism 폴더     | `children`, `onLeave`. 같은 div 안에 헤더와 메가 메뉴를 유지하며 sticky top 0·z-index 20·영역 이탈 이벤트를 함께 소유                                                                                  |
| `SiteHeaderContainer`의 랜드마크와 배치 | `SiteHeaderContent`, 같은 organism 폴더              | `primary`, `actions` 슬롯. header → Flex → 두 HStack의 DOM 순서, 높이 변수, PC 좌우 72px, 모바일 좌측 gutter·우측 9px, 간격 24px/6px 유지. 플랫폼에 따른 실제 콘텐츠 선택과 콜백 연결은 Container 소유 |
| `CheckoutPage`의 프레임·완료 단계       | `CheckoutLayout`, checkout 기능 폴더                 | `completed`, `children`. main/header, 최대 너비 1100px, PC/모바일 상하 여백, 진행 단계 유지                                                                                                            |
| `CheckoutPage`의 상태별 표시·폼 배치    | `CheckoutContent`, 같은 기능 폴더                    | 준비된 `rows`, `total`, `payment`, `completed`, `onPaymentChange`, `onSubmit`. 완료를 빈 장바구니보다 먼저 표시. PC `1fr 360px`·간격 60px, 모바일 `1fr`·간격 40px 유지                                 |
| 배송 필드와 결제 선택                   | `CheckoutShipping`·`CheckoutPayment`, 같은 기능 폴더 | controlled `payment`와 `onPaymentChange`. 기존 native input/radio, id/name/autocomplete, FormData와 부모 폼 검증, section 순서 유지                                                                    |
| 주문 행·금액 표시                       | `CheckoutSummary`, 같은 기능 폴더                    | `rows`, `total`. aside와 옵션별 key, 수량·금액 표시, 무료 배송·제출 버튼 유지. 상품 조회·총액 계산은 수행하지 않음                                                                                     |

헤더의 상태·포커스 정책은 `SiteHeader`에, 주문의 상태·목 데이터 조회·제출 콜백은 `CheckoutPage`에 남겼다. `checkout-summary.ts`는 옵션별 주문 행과 합계를 계산하는 순수 모듈이며 누락 상품을 제외한다. Windows 대소문자 해석과 `CheckoutSummary.tsx`의 모듈 해석이 충돌하지 않도록 파일명을 구분했다. 새 구조 컴포넌트는 각각 기존 organism/feature 내부 구현이며 별도의 공용 atom/molecule로 승격하지 않는다.

`Typography`에 `pageTitle`을 추가해 주문 제목의 직접 선언을 옮겼다. 역할은 간결한 페이지 제목(`as="h1"`)이며 PC·모바일 모두 32px, 굵기 700, 행간·자간 normal, 기존 기본 글꼴을 유지한다. `--type-page-title-{font-size,mobile-font-size,font-weight,line-height,letter-spacing}`가 토큰 계약이다. `heading7`의 모바일 16px나 `sectionHeading`의 40px/30px와 달라 기존 variant를 대신 적용하지 않았다. 공용 variant의 PC·모바일 스토리를 추가했다.

## 미사용 전용 Typography variant 정리 (2026-10-29)

운영 호출이 없던 `pageTitle`, `authTitle`, `authCaption`, `authBody`, `authSmall`과 실제 운영 호출 하나만 남아 있던 `loginTitle`을 표준 variant로 정리했다. 로그인 제목은 기존 크기를 보존하도록 `headingKr6` 웹·`headingKr5` 모바일 조합으로 바꿨다. 여섯 전용 variant 정의·토큰·가이드 예시·Storybook 예시를 제거하고, `loginTitle`을 포함한 전용 variant 의존 없이 표준 heading/body 체계만 남긴다. 출처는 위 `working_tree_sources`다.

## body Typography alias 제거 (2026-10-29)

별칭 `body`를 사용하는 홈 소개문, ContentLayout 설명, MainContentCard 본문, ProductCard 상품명을 표준 `bodyKr3` 웹·`bodyKr4` 모바일로 옮겼다. ProductCard는 상품명 전용 Panda 스타일에서 기존 웹 가변 글자 크기와 모바일 14px를 유지한다. Typography의 `body` variant와 `--type-body-*` 변수, Typography 가이드의 별칭 예시는 제거했다. 모노스페이스 variant는 운영 화면 호출은 없지만 Typography Storybook과 화면 인덱스 디자인 타입표에서 미리보기로 쓰이므로 유지한다. 출처는 위 `working_tree_sources`다.

## 미사용 모노스페이스 Typography variant 제거 (2026-10-29)

모노스페이스 variant는 운영 화면 호출 없이 퍼블리싱 가이드와 Typography Storybook 예시에만 있었다. 사용자가 요청해 `mono1`~`mono5`의 Typography 정의·타입과 해당 예시를 제거했다. 코드 표시 및 화면 인덱스 등에서 사용하는 Panda `mono` 글꼴과 자간 토큰은 별도로 유지한다. 출처는 위 `working_tree_sources`다.

유지 판단: `HeaderLogo`는 링크 의미·로고 크기·모바일 크기를, `HeaderTools`는 액션 간격과 Shift+Tab 경계를, `DesktopNavigation`은 nav와 메뉴 진입을 이미 소유하므로 그대로 사용한다. 기존 `Grid as="nav"`와 목록·표·네이티브 폼 의미도 유지한다. Base UI 전체 exports는 계속 1.8.0이며 기존 점검의 가용성·업그레이드 판단은 변하지 않는다. 이번 구조 분리에 새로운 primitive나 의존성은 필요하지 않다.

초기 점검 후보였던 주문/결제 기능 내부 분리는 이 후속 작업에서 반영했다. 메가 메뉴의 Navigation Menu 전환과 캐러셀의 Scroll Area 통합은 별도의 상호작용 이전 후보로 남는다.

후속 검증에서 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `npm run lint -- --ignore-pattern '.tmp*/**'`, `node --test tests/checkout-summary.test.mjs`(3개), `git diff --check`를 통과했다. 브라우저에서 `CompleteOrder`, `MobileCompleteOrder`, `MenuComposition` play 테스트 PASS를 확인했다. 주문은 required 제출 차단, 결제 수단 변경, 장바구니 비움 이후 완료 화면과 완료 콜백 1회 호출을 확인했고, 헤더는 hover 열기·영역 이탈 닫기·Tab 진입·Shift+Tab 복귀를 확인했다. PC 주문·375px 주문과 모바일 헤더 화면을 확인했으며 주문 제목은 두 플랫폼에서 32px/700, 모바일 행간·자간 normal이었다. 전체 lint의 기존 임시 산출물 제외 범위는 앞선 검증의 제한과 같다.

## 로그인 기능 점검 (2026-10-14)

대상은 `src/components/features/login/`이다. `LoginPage`는 상태·검증·라우팅을 이미 소유하므로 유지하고, `LoginContent`의 표시 책임을 같은 기능 폴더에서 분리했다. 공용 atom/molecule 승격이나 추가 context 없이 기존 DOM 순서와 중첩을 유지한다.

| 책임                  | 컴포넌트·API                              | 보존 계약                                                                                                                                                 |
| --------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| main·콘텐츠 너비·제목 | `LoginLayout({ children })`               | `Box as="main"`, 최대 너비 500px, PC 상단 96px·좌우 20px·하단 124px, 모바일 40px·16px·32px, h1 `login-title`와 줄바꿈                                     |
| 입력·옵션·안내        | `LoginForm`의 controlled 값과 명시적 콜백 | 같은 form/레이블/id/autocomplete, 아이디 저장·계정 찾기 순서, required 처리와 StatusMessage. `LoginContent`의 외부 props와 `LoginNotice` 타입 재수출 유지 |
| 제출·소셜 액션        | `LoginActions({ onUnavailable })`         | Stack 간격 8px·상단 8px, 버튼 높이·색상·아이콘·type, 데모 미연결 안내 콜백                                                                                |
| 가입 안내와 링크      | `LoginMembership()`                       | section의 `membership-title`, PC 여백 24px·모바일 32px, 본문 스케일, `/signup` 링크                                                                       |

`Typography loginTitle`은 로그인 환영 제목의 의미를 표현한다. 기존 `headingKr6`의 PC 36px와 로컬 모바일 강제 22px를 합친 토큰이며 두 플랫폼에서 Pretendard, 굵기 900, 행간 1.2, 자간 -0.02em을 유지한다. `--type-login-title-{font-size,mobile-font-size,font-weight,line-height,letter-spacing}`를 사용한다. 호출자는 `as="h1"`을 유지하고 로컬에서는 여백만 지정한다. 가입 안내 h2의 로컬 `fontWeight: medium`도 기존 `body3`에 `weight="medium"`을 전달하도록 옮겼다.

2026-10-19 Figma 로그인 화면 `957:28877`(모바일)·`957:28953`(웹)에서는 아이디 저장 오른쪽의 찾기 동작이 `아이디/비밀번호 찾기` 한 버튼이다. `LoginForm`은 입력 필드 사이 16px, 옵션 행 뒤 버튼까지 24px 배치를 `Stack`과 `LoginActions`의 Panda JSX 간격으로 유지한다. 찾기 버튼은 공통 `Button variant="link" size="md"`와 `Typography body4`를 쓰며 기존 `/login/find-account`로 이동한다. 별도 비밀번호 찾기 데모 안내와 구분선은 제거했다. 변경 범위는 작업 트리의 `src/components/features/login/LoginForm.tsx`와 `src/stories/features/login/LoginPage.stories.tsx`에서 확인했다.

Base UI 1.8.0 전체 exports를 기준으로 대응을 검토했다. FormField의 Field, Checkbox, Button은 기존 공용 래퍼를 유지한다. Form·Input·Separator·Toast는 설치 버전에서 지원하지만 네이티브 form/input, 장식용 구분선, 인라인 상태 안내의 기존 계약만으로 교체할 근거가 없어 유지한다. Dialog·OTP Field·Combobox 등 별도 상호작용을 추가할 관찰 근거는 없으며 의존성 업그레이드는 필요하지 않다.

## 추가 기능 폴더 점검 (2026-10-14)

사용자가 지정한 catalog, find-account, home, identity-verification, mypage, product, run-club, signup-terms, signup을 점검했다. 기존 staged 변경을 보존하고 아래 책임 경계와 타입 스케일을 개선했다. 모든 폴더에 새 추상화를 강제로 추가하지 않는다.

| 폴더                  | 판단·반영      | API와 보존할 계약                                                                                                                                                                                                                                                                                                        |
| --------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| catalog               | 유지           | ProductListingPage의 URL·필터·결과 계산, 기존 Layout/Content와 desktop/mobile leaf, 순수 filter/policy/metadata가 이미 분리됨. 필터 적용·초기화·정렬·뒤로가기 정책을 레이아웃으로 옮기지 않음                                                                                                                            |
| find-account          | 유지           | FindAccountPage/Content의 상태·표시 분리, 공용 이름 검증·인증 타이머, FormField/TextInput/StatusMessage와 ModalDialog 재사용. 인증번호 6자리·재요청·오류 표시 계약 유지                                                                                                                                                  |
| identity-verification | 유지           | Page가 인증 방식 이동을, Content가 두 버튼과 안내 배치를 담당. Grid·Center·Stack과 Typography, 명시적 onSelect 계약이 충분해 1개 버튼을 새 공용 카드로 승격하지 않음                                                                                                                                                     |
| home                  | 반영           | 기능 내부 `HomeLayout({ platform, children })`가 main의 overflow·배경·PC 하단 96px/모바일 72px와 섹션 간격 112px/72px를 소유. Page의 플랫폼 선택과 Hero→Category→BestSeller→Explore→ShoeFinder 순서 유지                                                                                                                 |
| signup                | 반영           | 기능 내부 `SignupLayout({ step, method, children })`가 가입 화면 레이아웃을 소유. 실제 `/signup`은 방법 선택만 표시하고 이메일은 `/signup/verify`로 이동, 카카오·네이버는 연결되지 않음을 안내한다. 구형 Signup Mockup 구현 4개와 전용 스토리는 2026-10-22 제거했으며 운영 회원가입 기능과 스토리를 유지한다.            |
| product               | 반영           | 기능 내부 `ProductDetailLayout({ viewer, isViewing, children, footer })`가 ContentLayout·전체 너비 프레임과 최대 1532px 내부 그리드·PC 2fr/.85fr 그리드·모바일 block·hidden 영역을 소유. viewer는 hidden 영역 바깥, 추천과 모바일 구매 액션은 그리드 뒤. 색상별 갤러리 key·크기 초기화·초점/스크롤 복원 콜백은 Page 유지 |
| signup-terms          | 반영           | 기능 내부 `SignupTermsDetail({ selected, previous, onClose, onPrevious })`가 기존 ModalDialog와 약관 본문·이전 약관 전환을 소유. Content는 약관 선택값과 목록·모달 조합, Page는 체크·이동 상태를 유지. 포털·모바일 fullscreen·스크롤 fade·닫기 계약 유지                                                                 |
| mypage                | 반영·후속 후보 | RunningProfilePage h1을 `Typography profileTitle`로 이전. 답변 상태·진행률과 추천 버튼의 완료 조건 유지. MyPage 회원 요약/메뉴와 MyPageStatusPage의 상태별 본문은 기능 내부 `MemberSummary`, `StatusContent` 추출 후보이며 준비된 데이터·액션 props와 기존 링크·모달 상태·모바일 배치를 보존해야 함                      |
| run-club              | 반영·유지      | SessionHero h1을 `Typography sessionTitle`로 이전. 기존 목록의 Page→Layout→Header/Results 및 상세의 Hero/Guide/Recommendations/Notice 책임은 명확해 유지. Guide의 포스터·안내 본문 스케일은 후속 Typography 정리 후보이며 PC 96px/모바일 42px 포스터와 행간 1.05·자간 -0.04em을 보존해야 함                              |

`profileTitle`은 기본 글꼴·PC 32px/모바일 28px·굵기 700·행간/자간 normal, `sessionTitle`은 기본 글꼴·36px/28px·900·1.2·-0.04em이다. 각각 `--type-profile-title-*`, `--type-session-title-*`의 PC/모바일 크기·굵기·행간·자간 토큰과 public variant 타입을 추가했다. 기존 heading variants와 전체 스케일이 달라 무조건 치환하지 않았다. 기존 h1 의미와 여백을 유지하며 PC·모바일 스토리를 추가했다. 상품 너비·메타 Typography의 정적인 `style={{ color: 'inherit' }}`는 같은 의미의 `tone="inherit"`로 옮겼다.

Base UI 전체 카탈로그에 대한 기존 가용성 판단(1.8.0)을 재사용했다. 관찰된 선택 입력·약관 모달·바텀시트는 공용 Radio/Checkbox/ModalDialog/BottomSheet를 유지하며 필요한 업그레이드는 없다. 상품 이미지 뷰어는 다른 본문을 숨기는 페이지 내 section이며 Carousel 선택·Escape·초점 복귀를 이미 소유한다. 이를 Dialog로 바꾸면 body 스크롤·포털·초점 트랩 계약이 달라지므로 구조 분리에서 자동 전환하지 않았다. OTP Field는 설치 버전 지원, 업그레이드 불필요이나 단일 TextInput의 현재 입력·자동완성 계약만으로 교체 근거가 부족하다. 정적인 프레임이나 장식 구분선에 Menu/Separator/Toast 등을 추가하지 않았다.

로그인과 추가 9개 폴더 변경 후 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `npm run lint -- --ignore-pattern '.tmp*/**'`가 통과했다. Windows CRLF를 허용하는 `core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol`로 이번 변경 범위의 `git diff --check HEAD`를 확인했다. 작업 트리 기준 OKF 매핑의 누락 문서가 없음을 확인했다.

브라우저에서 LoginFlow·MobileLoginFlow·UnavailableActions·DetailInteraction·MobileDetailInteraction의 5개 play 테스트 PASS를 확인했다. 로그인은 필수 입력 차단, 비밀번호 보기/숨기기, 체크박스, 데모 콜백 1회, 이동과 안내를 확인했다. 약관은 열기·이전 약관 전환·닫기를 확인했다. 홈·가입 details·상품 상세는 PC/375px 모바일 화면, 상품 이미지 뷰어는 열기→Escape→기존 버튼으로 초점 복원을 확인했다. computed style은 loginTitle 36px/22px·900, profileTitle 32px/28px·700, sessionTitle 36px/28px·900으로 확인했다. 스토리 검증은 실제 인증·소셜 연동 검증을 의미하지 않는다.

## 공통 컴포넌트 네 계층 점검 (2026-10-14)

대상은 atoms, layouts, molecules, organisms 전체 폴더의 패턴 검색과 대표 구현이다. 앞선 staged 변경을 보존하며, 줄 수가 아니라 독립적인 인터랙션·구조 책임을 기준으로 개선했다.

| 계층      | 반영 또는 유지             | 계약                                                                                                                                                                                                                                                                                              |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| atoms     | `RatingInput` 추가         | controlled `value: 0..5`, 숫자 `onValueChange`, 필수 `ariaLabel`, 선택적 `disabled`/`name`/`className`. 0은 미선택. 기존 Button을 Base UI Radio/Radio Group으로 조합해 점수별 접근 가능한 이름·선택 상태·키보드 이동을 제공. 별 glyph의 기존 24px 루트 스타일과 34px 최소 너비·Button 표현을 유지 |
| atoms     | `DescriptionList` 개선     | readonly items와 선택적 id 키를 지원. dl/dt/dd·두 열 그리드·가변 labelWidth CSS 변수는 유지하고 정적인 display:contents만 Panda css로 이전                                                                                                                                                        |
| layouts   | 유지                       | ContentLayout/ContentHeader의 페이지 프레임·헤더, BottomSheet의 Drawer·Header/Content/Footer가 이미 계약을 소유. 동적 CSS 변수·포털·스크롤·닫기 처리를 임의의 공용 Box로 바꾸지 않음                                                                                                              |
| molecules | ModalDialog 내부 조합 개선 | 같은 폴더의 `ModalDialogHeader({ title, closeLabel })`는 기존 header·Dialog.Title·Close를, `ModalDialogFooter({ children, scrollFade })`는 고정 footer·fade를 소유. 새 DOM 래퍼·context·공용 API 없이 기존 외부 props·Dialog context·포커스 처리를 유지                                           |
| organisms | ReviewManager 소비자 이전  | 별점 버튼 반복을 RatingInput으로 교체. 기존 rating 상태·미선택 검증·본문 입력·확인/취소·페이지 초기화는 유지하고 textarea·파일 입력의 접근 가능한 이름을 추가. 새 별점 atom이 구매 데이터나 라우트에 의존하지 않도록 분리                                                                         |
| organisms | 유지·후속 후보             | SearchDialog는 전체 검색용 크기·스크롤 계약이 ModalDialog와 달라 강제 통합하지 않음. 헤더의 Navigation Menu와 Carousel의 Scroll Area 전환은 기존 포커스/측정/Swiper 동기화 검증이 필요한 별도 후보                                                                                                |

ModalDialogHeader는 제목 높이 32px·header 최소 높이 56px·좌우 16px를, Footer는 좌우 16px·하단 24px·PC 버튼 너비 160px/모바일 100%·80px fade와 pointer-events:none을 보존한다. 이 부품은 molecule 내부 구현이므로 각각 공용 atom으로 승격하거나 별도 공용 스토리를 만들지 않고 ModalDialog의 기존/추가 시나리오로 검증한다.

설치된 Base UI 1.8.0 전체 exports를 다시 확인했다. Radio/Radio Group은 지원되며 업그레이드 없이 새 atom에 사용한다. 기존 Radio 래퍼에는 Button render/점수별 접근 이름 계약이 없어 RatingInput 내부에서 primitive를 조합하며 기능·organism에 직접 primitive를 흩어 놓지 않는다. Dialog·Drawer·Accordion·Collapsible·Checkbox·Select·Number Field·Slider·Progress·Toggle Group 래퍼는 유지한다. Alert Dialog는 리뷰의 네이티브 confirm 대체 후보이나 현재 취소 동작 자체를 교체할 근거가 부족해 유지했다. Navigation Menu·Scroll Area·Alert Dialog 모두 설치 버전 지원, 업그레이드 불필요다. 다른 카탈로그 항목도 설치 가용성과 관찰된 동작을 대조하되 정적 정보·네이티브 입력을 무조건 교체하지 않았다.

Typography는 기존 공통 variant와 호환되는 호출을 유지했다. 이번 추출의 별은 텍스트 스케일이 아닌 아이콘 glyph이므로 기존 Button과 glyph 스타일을 재사용하며 신규 Typography variant를 만들지 않는다. MemberHero의 이름/통계와 StoreResults의 헤더 등 직접 타입 선언은 후속 정리 후보이며 크기만 맞춰 기존 heading variant로 바꾸면 PC/모바일 굵기·행간·자간이 달라질 수 있다. Fieldset의 legend, DataRows의 label/value/meta, 표·설명 목록의 의미도 유지한다.

이번 변경은 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `npm run lint -- --ignore-pattern '.tmp*/**'`를 통과했다. 브라우저에서 RatingInput의 KeyboardSelection/Disabled/Mobile, ReviewManager의 WriteReview/MobileWriteReview, ModalDialog의 HeaderDismissal/ScrollFooter/MobileScrollFooter 등 8개 play 테스트 PASS를 확인했다. 미선택→클릭→화살표 이동, 비활성 콜백 차단, 리뷰 미입력 검증과 확인 닫기, 모달 제목 닫기/Escape/푸터 닫기를 확인했다. 모바일 모달은 실제 platform-mobile, 팝업 343px·푸터 버튼 바깥 너비 311px와 본문 overflow 스크롤을 확인했으며 별점과 모바일 모달 화면도 확인했다. 기존 임시 산출물을 제외한 lint 제한을 유지한다.

## 국가 선택·계정 복구 후속 재사용 점검

지정 범위는 locales, identity-verification, find-account, catalog, account-locked다. 아래 구현은 기능 내부에 두며 공용 atom으로 승격하지 않는다.

| 관찰한 책임                                         | 반영한 소유자·API                                                                                                                                                           | 유지한 의미·반응형·상태 계약                                                                                                                                                   |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LocalesPage의 데이터·프레임·지역 목록 혼합          | `locales.data.ts`의 readonly `LocaleRegion`/`LocaleCountry`, `LocalesLayout({ children })`, `LocaleRegionSection({ region })`                                               | main → 제목 영역 → 콘텐츠 → section 순서, 링크·언어별 항목·국기·목록 순서 유지. PC 4단/모바일 2단 CSS columns, 간격 48px/24px 유지. Grid로 바꾸면 순서가 달라져 채택하지 않음  |
| PasswordResetPage의 중첩 필드 렌더 함수·페이지 표현 | `PasswordResetContent({ password, confirmation, errors, onFieldChange, onSubmit, completion })`, `PasswordResetField({ name, label, placeholder, value, error, onChange })` | main/section/form, 최대 500px, PC 상단 96px/모바일 40px, required·autocomplete·label·오류 설명 연결·alert 유지. 상태, touched 이후 확인 검증, 제출, 완료 모달/이동은 Page 소유 |
| 계정 복구의 비렌더링 규칙                           | `passwordValidation.ts`의 `validatePasswordReset`, `phoneNumber.ts`의 형식·유효성 함수                                                                                      | 영문/숫자/특수문자 포함 12자 이상·공백 금지, required sentinel, 비밀번호 일치, 전화번호 11자리 절단과 기존 하이픈 형식·허용 접두어 유지                                        |
| AccountLockedPage의 라우팅과 모달 표현 혼합         | `AccountLockedContent({ onClose, onConfirm })`                                                                                                                              | 공통 ModalDialog의 md 568px·버튼 너비 160px·모바일 설명 줄바꿈 유지. Page가 닫기 `/login`, 확인 `/login/account-locked/verification` 이동 소유                                 |

`AccountLockedContent`의 확인 버튼 너비 160px·중앙 정렬과 40px 높이는 공통 `ModalDialogFooter`가 담당한다. 모달은 공통 `ModalDialog`의 `size="md"`(최대 568px)와 기본 배경을 사용한다. 사용하지 않는 별도 오버레이 선언은 제거하고, 모바일에서만 설명 줄을 바꾸는 span 스타일은 로컬 `css`로 유지한다. 출처는 작업 트리의 `src/components/features/account-locked/AccountLockedContent.tsx`, `src/components/common/molecules/ModalDialog/ModalDialogFooter.tsx`다.

| 관찰한 책임                                         | 반영한 소유자·API                                                                                                                                                           | 유지한 의미·반응형·상태 계약                                                                                                                                                                             |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LocalesPage의 데이터·프레임·지역 목록 혼합          | `locales.data.ts`의 readonly `LocaleRegion`/`LocaleCountry`, `LocalesLayout({ children })`, `LocaleRegionSection({ region })`                                               | main → 제목 영역 → 콘텐츠 → section 순서, 링크·언어별 항목·국기·목록 순서 유지. PC 4단/모바일 2단 CSS columns, 간격 48px/24px 유지. Grid로 바꾸면 순서가 달라져 채택하지 않음                            |
| PasswordResetPage의 중첩 필드 렌더 함수·페이지 표현 | `PasswordResetContent({ password, confirmation, errors, onFieldChange, onSubmit, completion })`, `PasswordResetField({ name, label, placeholder, value, error, onChange })` | main/section/form, 최대 500px, PC 상단 96px/모바일 40px, required·autocomplete·label·오류 설명 연결·alert 유지. 상태, touched 이후 확인 검증, 제출, 완료 모달/이동은 Page 소유                           |
| 계정 복구의 비렌더링 규칙                           | `passwordValidation.ts`의 `validatePasswordReset`, `phoneNumber.ts`의 형식·유효성 함수                                                                                      | 영문/숫자/특수문자 포함 12자 이상·공백 금지, required sentinel, 비밀번호 일치, 전화번호 11자리 절단과 기존 하이픈 형식·허용 접두어 유지                                                                  |
| AccountLockedPage의 라우팅과 모달 표현 혼합         | `AccountLockedContent({ onClose, onConfirm })`                                                                                                                              | 별도 fixed 배경·blur·z-index 90 래퍼를 제거하고 공통 ModalDialog backdrop을 사용한다. 버튼 너비 160px·모바일 설명 줄바꿈 유지. Page가 닫기 `/login`, 확인 `/login/account-locked/verification` 이동 소유 |

지역 제목의 `region-Asia Pacific`처럼 공백이 있던 id/aria-labelledby는 `region-asia-pacific` 등 명시적 고유 ID로 수정했다. aria-labelledby의 공백 토큰 분리로 지역 이름을 잃는 문제를 해소한다. 국가 링크 URL 자체는 변경하지 않았다.

`localeHeading`은 배송 국가 선택 제목의 공통 Typography variant다. `as="h1"`, 기본 글꼴, PC 20px/모바일 16px, 700, 행간·자간 normal을 유지한다. `--type-locale-heading-{font-size,mobile-font-size,font-weight,line-height,letter-spacing}` 토큰·공개 타입과 PC/모바일 스토리를 함께 추가했다. feature-local 스타일은 여백·배치만 소유한다.

유지 판단: catalog의 ProductListingPage는 URL/필터/정렬/비교 상태를, Layout/Content 및 기존 작은 부품은 프레임·결과·PC sticky 필터/모바일 bottom sheet를, 순수 모듈은 정책·메타데이터를 이미 소유한다. identity-verification은 Page가 휴대폰 인증 이동을, Content가 선택 UI와 레이아웃을 소유한다. FindAccountContent와 AccountUnlockCompletePage의 의미 있는 구조도 유지한다. 아이핀 선택의 기존 미구현 동작은 이번 구조 점검에서 바꾸지 않는다.

Base UI 1.8.0 전체 package exports를 재확인했다. Dialog는 account-locked/완료 모달의 포털·Escape·포커스 동작에 해당하며 기존 ModalDialog 래퍼로 충족한다. Drawer·Accordion·Checkbox·Select·Slider·Number Field는 catalog의 필터 상호작용에 해당하며 기존 공통 래퍼를 유지한다. Field/Form/Input은 설치 버전 지원이나 기존 FormField/TextInput 및 네이티브 required/label 계약을 대체할 새 근거가 없어 유지한다. OTP Field도 지원되지만 계정 찾기의 인증번호는 복합 칸/화살표 탐색 요구 없이 단일 TextInput이므로 유지한다. 모두 업그레이드 불필요이며 새 primitive를 도입하지 않았다. 정적 국가 링크에는 Navigation Menu를 적용하지 않는다.

이번 후속 작업에서 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `npm run lint -- --ignore-pattern '.tmp*/**'`, `node --test tests/account-recovery.test.mjs`(3개)를 통과했다. 브라우저에서 PasswordResetPage의 RequiredFieldsError/ConfirmationMismatch/Complete/MobileError, AccountLockedModal의 ConfirmNavigation/CloseNavigation/EscapeNavigation, Locales의 Default/Mobile 등 9개 play 테스트 PASS를 확인했다. PC 비밀번호 폼·국가 목록, 375px 오류 표시·계정 잠금 모달·국가 목록을 확인했고 localeHeading은 H1, PC 20px/모바일 16px·700·normal을 확인했다. lint는 기존 `.tmp*` 산출물을 제외한 결과다.

런클럽 `RunClubBadge`의 공통 높이를 52px에서 28px로 조정했다. Road/Trail 색상과 기존 Typography·여백 계약은 유지한다. 이는 구조 추출과 분리된 시각적 수정이며 근거는 해당 TSX의 작업 트리다.

## 스타일 기준

`AGENTS.md`가 스타일 규칙의 기준이다.

- 컴포넌트 스타일은 해당 TSX 파일에서 Panda `css`·`cva`로 작성한다.
- `*.module.scss`를 만들거나 유지하지 않는다.
- 반응형 스타일은 기존 값과 동작을 유지한다.
- 최상위 선언과 `export` 사이에는 빈 줄을 둔다(`AGENTS.md`의 코드 포맷 규칙).
- `panda.config.ts`에 토큰과 `.platform-mobile &` 조건이 있다. 포털로 `<body>`에 렌더되는 요소도 이 조건을 받도록 `platform-*` 클래스는 `src/app/layout.tsx`의 `<body>`에 붙는다.
- `styled-system/jsx`의 레이아웃 도구와 공통 `Typography`를 재사용한다.
- 전역 SCSS는 폰트·전역 레이아웃 등의 기반 스타일을 담당한다.
- 마이페이지 주문 카드 상품 사진은 공용 `ProductThumbnail`로 렌더하고 96px 정사각형 슬롯은 페이지 레이아웃에서 지정한다. Typography는 기본 `language="auto"`가 한글을 감지해 한국어 토큰을 선택하므로 호출부에서 `Kr` 접미사를 반복하지 않는다. 프로필 이동은 공용 `ButtonLink`, 구분선은 Panda `Divider`를 사용한다.
- 마이페이지의 리뷰·등급·쿠폰·회원정보·배송지·관심상품·최근 본 상품·재입고 알림 화면은 `MyPageStatusPage`에서 기능별 화면으로 분기한다. 공통 `MyPageFrame`이 탐색 메뉴와 Breadcrumb을 소유하고 각 화면은 기존 Button, FormField, TextInput, SegmentedControl, ModalDialog, ProductCard, ProductThumbnail을 재사용한다. 현재 목록과 입력 결과는 화면 내부의 데모 상태이며 서버 저장소와 연결하지 않는다. 대응 모바일 시나리오는 `src/stories/features/mypage/MyPageDesign.stories.tsx`에 둔다.
- 회원정보의 마케팅 정보 수신 동의 요약은 모바일 `heading7` 제목과 `body4` 세 행으로 구성한다. 제목·행 목록은 24px, 행끼리는 16px을 띄우고 각 행의 상태를 오른쪽 정렬한다. 편집 상태도 이메일·모바일 쿠폰북·문자/카카오톡 전송매체 세 행으로 표시하며, 각 행은 왼쪽 항목명과 오른쪽 `수신`/`수신안함` 라디오를 가로 배치한다. 문자와 카카오톡은 하나의 선택값을 공유한다. 근거: [Figma 수신 동의 노드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=789-24649&m=dev), 제공된 편집 상태 캡처 및 `src/components/features/mypage/MyPageProfile.tsx` 확인(2026-10-20).
- 회원정보의 섹션 사이 1px 경계선은 `borderTop` 대신 Panda `Divider`(`orientation="horizontal"`, `bg="black.20"`)로 표시한다. 선 뒤 16·24·20px 간격은 각각 바깥 `Stack`의 `gap`으로 유지한다. 근거: `src/components/features/mypage/MyPageProfile.tsx` 작업 트리 확인(2026-10-15).
- 회원정보 하단 보기 상태는 마케팅 동의 요약, 결혼유무, 안내문과 `회원정보 수정` 버튼으로 구성한다. 편집 상태는 마케팅 동의 편집 뒤 구분선, `부가정보`의 결혼유무 라디오, 48px 취소·변경사항 저장 버튼과 회원탈퇴 안내/링크 순서로 배치한다. 라디오에서 버튼까지 24px, 저장 버튼에서 탈퇴 안내까지 40px을 두며 보기/편집의 결혼유무 값은 같은 상태를 사용한다. 근거: [Figma 회원정보 수정 노드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=789-25505&m=dev), 제공된 보기/수정 캡처 및 `src/components/features/mypage/MyPageProfile.tsx` 확인(2026-10-20).
- `MyPageReviews`의 작성 완료 목록은 읽기 전용 `RatingStars`를 본문 위에 표시한다. 초기 데모 리뷰는 4.5점으로 보여주고, 작성·수정 후에는 화면 내부 상태에 저장한 별점과 본문을 표시한다. 입력용 `RatingInput`은 모달에서 그대로 사용한다. 근거: `src/components/features/mypage/MyPageReviews.tsx`와 `src/components/common/atoms/RatingStars/RatingStars.tsx` 작업 트리 확인(2026-10-15).
- 이 여덟 화면의 타이포는 Figma의 12·14·16·20·22px 역할을 기존 Typography variant로 표현한다. 날짜·숫자는 영문 서체, 뒤따르는 한국어 단위·라벨은 한국어 서체를 각 Typography에 명시해 한 줄에서도 언어별 굵기와 자간을 유지한다. 여백과 정렬은 Box·Stack·HStack이 담당한다.
- `MyPageRewards`는 모바일 Figma 화면에서 결정한 Typography 값을 `mo`에 지정한다. `variant`로 두 플랫폼에 동일한 값을 적용하지 않는다. 영문·숫자만 있는 콘텐츠는 기본 `language="auto"`가 영문 변형을 고르므로 `language="en"`을 반복하지 않는다. 근거: `src/components/features/mypage/MyPageRewards.tsx`와 Typography의 언어 변형 결정 로직 작업 트리 확인(2026-10-15).
- `MyPageRewards`의 등급 카드에서 `--tier-color`는 카드 배경과 검은 원 안 이니셜 글자색에 함께 적용한다. ELITE·ADVANCED·RUNNER는 각각 Figma color foundation의 `blue.100`·`citrus.100`·`offWhite.100` 토큰을 변수에 연결한다. 근거: `src/components/features/mypage/MyPageRewards.tsx`, `panda.config.ts` 및 생성 CSS 확인(2026-10-15).
- 등급 혜택과 회원 공통 혜택의 순번은 `ol`의 CSS 마커 대신 `map`의 인덱스를 `Typography`로 출력한다. 주항목과 순번은 모바일 `body4`(14px), 보조 설명은 `body5`(12px)를 쓰며 설명 불릿도 텍스트로 표시한다. 목록의 의미 구조는 `ol`·`li`로 유지한다. 근거: `src/components/features/mypage/MyPageRewards.tsx` 작업 트리 확인(2026-10-15).
- 등급 혜택 상세와 문의 등록 유의사항의 불릿은 `li`의 `HStack` 안에서 `・` 기호와 본문 `Typography`를 별도 요소로 둔다. 긴 설명이 다음 줄로 넘어가도 본문 시작선에 정렬되며, 두 목록은 각각 기존 모바일 `body5` 및 웹 `body4`·모바일 `body5` 값을 유지한다. 근거: `src/components/features/mypage/MyPageRewards.tsx`, `src/components/features/support/InquiryCautions.tsx` 작업 트리와 사용자 지정 모범 사례 확인(2026-10-19).
- 회원 공통 혜택은 Figma 노드 `714:22146`의 343px 폭·1px 외곽선·가로 16px/세로 24px 안쪽 여백을 따른다. 제목은 모바일 `heading6`(20px), 네 묶음 제목은 `heading7`(16px), 번호 문장은 `body4`(14px), 쿠폰 조건은 `body5`(12px)와 원형 불릿으로 구분한다. 제목과 목록·묶음 간격은 20px, 묶음 제목과 항목 간격은 12px, 번호 항목 간격은 8px다. 근거: [Figma 공통 혜택 노드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=714-22146&m=dev) 화면·세부 속성 및 `src/components/features/mypage/MyPageRewards.tsx` 작업 트리 확인(2026-10-15).
- 쿠폰 목록의 탭과 결과 목록·결과 목록과 더보기 버튼은 각각 24px 간격을 둔다. 총 개수와 첫 카드 사이 8px, 카드끼리는 16px이다. 카드 안은 제목과 금액 사이 24px, 금액과 조건 사이 12px, 조건과 사용 기간 사이 4px을 둔다. 근거: [Figma 쿠폰 목록 노드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=753-18722&m=dev) 및 `src/components/common/organisms/MyPage/CouponManager.tsx` 작업 트리 확인(2026-10-15).
- `EmployeeCoupons`는 쿠폰 등록과 쿠폰 내역 사이에 50%·30% 발급 안내 두 건을 나란히 표시한다. 각 항목은 `black.10` 배경, 16px 안쪽 여백, 8px 간격과 18px Font Awesome Regular `faCircleCheck` 아이콘을 사용한다. 펼침 상태나 추가 쿠폰 목록은 두지 않는다. 근거: [Figma 임직원 쿠폰 노드](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=764-19062&m=dev), `src/components/common/organisms/MyPage/EmployeeCoupons.tsx` 작업 트리 확인(2026-10-20).
- `SegmentedControl variant="underline"`는 리뷰·쿠폰의 동일한 전체 폭 밑줄 탭 표현을 소유한다. 옵션 수에 관계없이 버튼을 균등하게 배치하고 선택 항목에 검은 하단선을 표시한다. 기존 기본 버튼형과 `unstyled` 확장 API는 유지한다.

`styled-system/`과 `src/styles/panda.css`는 생성 결과이며 Git에서 제외한다. 생성 CSS를 직접 수정하지 않고 TSX나 Panda 설정을 바꾼 뒤 `npm run panda`를 실행한다.

## 마이페이지 지정 범위 재사용 점검 (2026-10-15)

범위는 `features/mypage`, `organisms/MyPage`, `atoms/SegmentedControl`이다. Typography·토큰·관련 스토리는 타입 스케일 이전과 검증을 위해 확인했다. 기능 전용 구성은 기존 소유 폴더 안에 두며 공용 계층으로 승격하지 않았다.

| 관찰한 책임                                              | 반영한 API와 소유자                                                                                 | 보존 계약                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 러닝 프로필 페이지가 답변 상태와 화면 스타일을 함께 소유 | 기능 내부 `RunningProfileContent({ questions, answers, answeredCount, completed, onAnswerChange })` | 상태·완료 계산은 `RunningProfilePage` 소유. header → 진행률 → 질문 → footer 순서, 진행률 여백 32px/50px, 질문 간격 42px, 모바일 sticky bottom 0·좌우 -16px·상단 30px·패딩 14px/16px 유지. `Box`·`Grid`는 기존 div를 그대로 렌더링                                                                                                |
| 쿠폰 목록의 article 표시와 필터·등록·상세 상태 혼재      | organism 내부 `CouponCard({ coupon, onDetails })`                                                   | article/h3, 패딩 16px/24px, 카드 내부 24px/12px/4px 간격, 상세보기 콜백 유지. 카테고리 변경 시 5개로 초기화, 등록·모달 상태는 Manager 소유. 기존 `CouponManager`의 `CouponItem` 타입 import 경로는 re-export로 유지                                                                                                              |
| 밑줄형 선택 버튼의 직접 타입 선언                        | `Typography as="button" variant="selectionLabel"`를 Toggle의 render로 사용                          | 버튼 DOM을 추가하지 않고 Base UI 이벤트·ref·선택 속성을 전달. 한국어 글꼴, PC/모바일 16px·500·행간 1.3·자간 normal. `--type-selection-label-{font-size,mobile-font-size,font-weight,line-height,letter-spacing}` 토큰 계약. 기존 `ctaKr1`은 600·음수 자간이므로 대체하지 않음. 기본형·unstyled·옵션 비활성·빈 문자열 인코딩 유지 |

`EmployeeCoupons`는 Figma 업데이트에 따라 기존 5개 칩과 펼침·접힘 인터랙션을 제거하고 50%·30% 쿠폰 발급 안내 두 건으로 단순화했다. 두 항목은 균등 너비로 나란히 표시하며 체크 아이콘을 포함한다.

### Base UI와 유지 판단

설치된 `@base-ui/react` 1.8.0 전체 exports를 [공식 카탈로그](https://base-ui.com/react/overview/quick-start)와 대조했다. Accordion, Alert Dialog, Autocomplete, Avatar, Button, Checkbox/Group, Collapsible, Combobox, Context Menu, Dialog, Drawer, Field/Fieldset/Form/Input, Menu/Menubar, Meter, Navigation Menu, Number Field, OTP Field, Popover, Preview Card, Progress, Radio/Group, Scroll Area, Select, Separator, Slider, Switch, Tabs, Toast, Toggle/Group, Toolbar, Tooltip 모두 설치 버전에 있다. 이번 범위에는 업그레이드가 필요한 후보가 없다.

- **keep — Toggle Group/Toggle**: 쿠폰·리뷰는 목록 필터이며 독립 탭 패널을 연결하지 않는다. 공용 SegmentedControl의 controlled 선택과 roving focus를 유지한다. 설치 버전 지원, 업그레이드 불필요.
- **keep — Dialog, Checkbox, Radio Group, Progress**: 상세·수정 모달, 기본 배송지, 수신 동의, 진행률은 기존 wrapper가 담당한다. 기능에서 primitive를 직접 재구현하지 않는다. 모두 설치 버전 지원, 업그레이드 불필요.
- **keep — 네이티브 select/input/form 및 confirm**: 기존 정렬·입력·필수 검증·리뷰 취소 의미를 유지한다. Select, Input, Form, Alert Dialog는 설치 버전에서 지원하지만 네이티브 동작을 교체할 추가 요구가 없다. 업그레이드 불필요.
- **keep — EmployeeCoupons**: 최신 Figma에서 두 개의 고정 안내 항목만 표시하므로 접힘·펼침 primitive가 필요하지 않다. 50%·30% 항목의 균등 배치와 아이콘을 유지한다.
- **keep — MyPageFrame, OrderTile, MyPageMenuSection, ProfileField, QuickLinkGrid**: 프레임·주문 표시·섹션 내비게이션·필드·반응형 링크 격자의 책임이 이미 명확하다. nav·article·form·목록 의미와 DOM 순서를 유지한다. 단순 태그 교체나 public component 추가 근거로 삼지 않는다.

### 후속 추출 후보

- `MyPageReviews`의 목록과 편집 화면 → 같은 기능 폴더의 `MyPageReviewList`(준비된 행·전체 개수·정렬값·작성/정렬/더보기 콜백)와 `MyPageReviewEditor`(별점·본문·오류·저장/닫기 콜백). 정렬·10개씩 더보기·작성 데이터 상태는 페이지에 남기고, 기존 빈 상태·모달 포커스 복귀·64px 썸네일을 보존한다. 정렬 select의 16px·500 직접 선언은 글꼴·상속 행간까지 확인한 후 Typography `as={Select}`로 이전한다.
- `MyPageProfile`의 보기/편집 영역 → 기능 내부 `ProfileDetails`·`ProfileForm`에 준비된 필드와 변경/제출 콜백을 전달한다. 마케팅 세 행·수신 동의별 상태·폼 검증·탈퇴 모달의 수명과 간격을 보존한다.
- `MyPageRewards`의 두 번호형 혜택 목록 → 기능 내부 `MembershipBenefitList({ items })`. 번호·보조 불릿·본문/설명 Typography·간격 8px/4px과 현재 목록 DOM을 보존한다. 단일 기능 소비이므로 공용 organism 승격 근거는 없다.

현재 변경에는 신규 스토리 파일과 기존 스토리 수정이 포함되지 않는다. 후속 검증에서는 PC/모바일 러닝 프로필의 진행률·완료 버튼, 쿠폰 필터 초기화·더보기·상세 모달과 밑줄형 선택의 키보드 동작을 확인해야 한다.

### 이번 검증 결과

이전 구현 작업에서 `npm run panda`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `git diff --check`를 통과했다. 이 기록은 당시 스토리를 포함한 작업 트리 기준이며 현재 커밋의 브라우저 검증을 의미하지 않는다. 전체 `npm run lint`는 기존 `.tmp*` Storybook 번들 산출물에서 실패했으며 `npm run lint -- --ignore-pattern '.tmp*/**'`는 통과했다. Storybook 빌드의 의존성 `use client` 번들 경고는 빌드를 실패시키지 않았다. 연결 가능한 브라우저가 없어 PC/모바일 시각 확인과 play 실행은 수행하지 못했다. `pendingDocs(false)`의 작업 트리 OKF 검사에는 누락 문서가 없으며, 스테이징 기준 검사나 커밋을 수행한 것으로 기록하지 않는다.

## PR #30 충돌 해결 (2026-10-15)

`publishing` 병합 시 양쪽의 Typography 추가를 함께 유지했다. `selectionLabel`과 `navigationPromoTitle`, 러닝세션 전용 variant 및 대응 CSS 토큰을 보존한다. `MyPageStatusPage`는 개별 마이페이지 화면을 선택하는 현재 구조를 유지하고 옛 `event-entries` 종류·샘플 데이터는 제거했다. 실제 `/mypage/event-entries` 경로와 route story는 publishing의 `RunClubPage` 직접 연결을 유지한다. 메뉴·러닝세션 문서와 마이페이지 재사용 점검 기록은 함께 남긴다. 병합 결과에서 Panda 생성, 타입 검사, `.tmp*` 산출물을 제외한 lint, 앱·Storybook 빌드, `node --test tests/app-router.test.mjs`의 두 검사를 통과했다. 브라우저 시각·상호작용 검증은 수행하지 않았다.

## IA 기준 한국어 페이지 Storybook (2026-10-22)

사용자가 제공한 IA 시트 `FO` 탭의 메뉴명과 화면 구분을 참고해 기존 PAGES 스토리 185개를 한국어로 분류했다. 상위 순서는 메인 → 상품 → 탐색 → 장바구니 → 주문 → 마이페이지 → 고객센터 → 로그인 → 회원가입 → 공통이며, 화면별 번호 폴더 아래 WEB → Mobile 순서로 등록한다. 각 화면의 오류·빈 목록·상태·입력 흐름도 한국어로 표시하고 기본 사례 Default, 해상도 표기와 브랜드명은 유지한다.[^ia-google-sheet-20261022]

- MEN·WOMEN·SHOES에서 공유하는 상품목록·상품상세는 상품 아래의 공통 화면으로 유지한다. 메뉴별 미구현 화면을 새로 만들거나 중복 등록하지 않는다.
- 기존 마이페이지 RunClub 목록·상세는 IA의 EXPLORE에 대응하는 탐색 아래 러닝세션으로 옮겼다. Figma Screens에 섞여 있던 Mobile 화면은 관심상품·오늘 본 상품·재입고 알림 상품·상품리뷰·회원등급·쿠폰·회원정보확인 및 수정·배송지 관리로 분리했다. WEB 구현이 없는 화면에는 Mobile만 등록한다.
- 로그인은 로그인·아이디 및 비밀번호 찾기·결과·재설정·계정 잠금 안내로, 회원가입은 가입 안내·가입여부확인·휴대폰 인증·약관동의·회원 정보 입력·마케팅 동의 안내로 분류한다. 하나의 기존 화면에서 처리하는 아이디·비밀번호 찾기는 합쳐 유지한다.
- 검색결과는 상품목록에서 공통으로 옮기고, 404에러페이지·시스템점검페이지·기타에러페이지·국가 및 지역 선택을 공통에 둔다. 기존 시나리오·decorator·플랫폼 설정을 재사용한다.
- 고객센터는 사용자가 앞서 지정한 0~9번 순서와 마일리지 보존을 우선한다. IA의 삭제 표시는 기존 스토리 삭제 지시로 취급하지 않는다. 공용 컴포넌트와 개발용 스토리의 분류는 유지한다.

`IaStructurePage.tsx`의 미리보기 Storybook ID도 새 경로로 맞췄으며 IA 번호·화면 데이터·완료 상태는 변경하지 않았다. 소스는 작업 트리의 `.storybook/preview.ts`, `src/stories/features/`, `IaStructurePage.tsx`이다. 2026-10-22 Codex가 ESLint·타입 검사·Storybook production build를 통과했고, 빌드/개발 인덱스에서 185개 페이지 스토리 보존·비페이지 스토리 동일·IA 미리보기 링크 48개 해석을 확인했다. 브라우저에서 상위 한국어 분류와 번호 폴더 순서를 확인했다. 개발 서버가 파일 저장 중의 일시적 파싱 오류를 캐시한 경우 변경 완료 후 파일 감시 이벤트를 다시 발생시켜 인덱스를 갱신했다.

## SUPPORT Storybook 탐색 구조 (2026-10-22)

고객센터 스토리는 `PAGES/고객센터/번호. 이름/WEB` 또는 `/Mobile`에 등록한다. 폴더는 0. 고객센터 메인, 1. FAQs, 2. 공지사항, 3. 1:1문의, 4. 매장 찾기, 5. 온라인 회원 등급 안내, 6. 사이즈 가이드, 7. 배송 및 반품안내, 8. 세탁 및 손질 방법 안내, 9. 약관 순서이며, `.storybook/preview.ts`의 `storySort.order`가 각 폴더와 WEB → Mobile 순서를 고정한다.

공지사항 Mobile에는 목록 Default와 상세를, 1:1문의의 각 플랫폼에는 기존 목록·상태와 문의 작성을 함께 둔다. 모바일 첨부파일 미리보기도 유지한다. 온라인 회원 등급 안내의 WEB·Mobile에는 회원 안내 Default와 마일리지를 함께 두며, Mobile 회원 안내는 기존 SupportExperiencePage를 재사용한다. 별도 NoticeDetail·InquiryNew·Mileage 스토리 등록 파일은 통합되어 제거했다. 앱 화면과 기능, 기존 play·viewport·navigation 경로는 유지한다. 상위 폴더 이름은 SUPPORT에서 고객센터로 변경했다. 제목 변경으로 Storybook ID와 링크는 변경된다.

출처는 작업 트리의 `.storybook/preview.ts`와 `src/stories/features/support/`이다. 2026-10-22 Codex가 타입 검사와 Storybook production build, 빌드 인덱스의 10개 폴더·20개 플랫폼 그룹·30개 스토리 등록을 확인했다. 브라우저에서 10개 폴더의 번호순·WEB → Mobile 순서와 공지 상세, WEB·Mobile 문의 작성, WEB·Mobile 마일리지 및 새 회원 안내 Mobile 렌더링을 확인했다. 회원 안내·마일리지 본문은 기존의 디자인 작업 중 상태를 유지한다.

## Mockup Storybook 제외 및 회원가입 정리 (2026-10-22)

사용자 요청에 따라 AGENTS.md의 Storybook 정책에 Mockup 노출 금지와 안정화된 기능의 구형 Mockup 제거 원칙을 추가했다. `.storybook/main.ts`는 `src/stories/`에서 파일을 열거하고 상대 경로나 파일명에 `mockup`이 포함된 스토리를 대소문자 구분 없이 제외한다. 다른 경로에 Mockup 제목으로 우회 등록하는 것도 정책상 허용하지 않는다. 앞선 Mockup Storybook 보존 기록은 당시 이력이며 현재 등록 정책은 이 절을 따른다.

참조를 확인한 결과 회원가입 Mockup은 운영 코드에서 사용하지 않았으므로 `src/shared/Mockup/signup/`의 SignupTermsStep·SignupTermsAgreements·SignupDetailsStep·SignupCompleteStep과 `src/stories/features/Mockup/signup/SignupSteps.stories.tsx`를 삭제했다. 운영 회원가입의 약관·정보 입력·완료 기능과 한국어 PAGES 스토리는 유지한다. 출처는 작업 트리의 AGENTS.md, .storybook/main.ts와 제거 전 다섯 파일의 import 참조 조사다.

2026-10-22 Codex가 설정 ESLint·Prettier, 전체 타입 검사와 Storybook production build를 확인했다. 이전 빌드와 비교해 Mockup/Signup 사례 6개만 제거되고 나머지 스토리가 동일하며 페이지 스토리 185개가 유지됨을 확인했다. 개발 서버 index에서도 Mockup 미노출과 페이지 스토리 수를 확인했고 OKF 작업 트리 매핑과 diff 공백 검사를 통과했다.

## Storybook

로그인 소셜 버튼의 카카오·네이버 표시는 등록된 공통 `Icon` 자산 `social/kakao`, `social/naver`를 18px로 사용한다. 버튼의 브랜드 색과 클릭 시 데모 안내는 `LoginActions`에 유지한다.

`.storybook/main.ts`는 `src/stories/` 아래의 `*.stories.ts`·`*.stories.tsx` 파일만 탐색하고, 상대 경로나 파일명에 `mockup`이 포함된 파일은 대소문자 구분 없이 제외한다. `readdirSync`로 파일을 열거하고 경로 구분자를 정규화한 뒤 명시적 스토리 경로를 반환한다. `public/`을 정적 자산으로 제공하고 접근성·문서 애드온을 사용한다.

모든 `*.stories.ts`·`*.stories.tsx`는 `src/stories/` 아래에 작성한다. 컴포넌트는 `components/`, 기능 화면은 `features/`에서 원본 계층을 따르고 기존 별칭으로 구현을 가져온다. `src/shared/`·`src/app/`에는 스토리를 함께 두지 않는다. 이 기본 규칙은 `AGENTS.md`에 명시하며 마이페이지 스토리도 `src/stories/features/mypage/MyPage.stories.tsx`로 옮겼다.

전역 `nextjs.appDirectory: true`가 App Router 탐색 컨텍스트를 제공한다. 경로·파라미터가 필요한 스토리는 Next.js navigation 설정이나 제공되는 모킹을 사용한다. React Router 래퍼를 추가하지 않는다.

뷰포트 프리셋은 3840, 2560, 1920, 1600, 1200, 768, 375px이다. 접근성 검사 설정 `a11y.test: todo`는 검증 통과를 의미하지 않는다.

[로컬 실행](../development/setup.md), [변경 검증](../development/verification.md)을 참고한다.

## 모바일 전체 메뉴 (2026-10-15)

첫 화면 메뉴 링크·버튼과 상세 뒤로가기의 공통 row는 49px 최소 높이 대신 Panda py=4(상하 16px)를 사용한다. 버튼 초기화는 px=0만 적용해 세로 패딩을 보존하며 실제 높이는 텍스트 높이와 패딩으로 결정한다. 2026-10-15 Codex 검증: MenuDrawer Default 스토리의 Best 링크와 Men 버튼에서 padding-top/bottom이 모두 16px인 것을 확인했다. 변경 파일 ESLint와 TypeScript 검사를 통과했다.

후속 구조 개선과 공개 API 변경은 [Organisms 재사용 점검](organisms.md)을 참고한다. Drawer 프레임·헤더·탐색·고객 지원 DOM과 스타일은 같은 organism 폴더의 전용 컴포넌트가 소유하며, 메뉴 상태와 포커스 전환 정책은 `MenuDrawer`에 남겼다. 웹·모바일 배너는 `MegaMenuAD`의 `presentation`으로 조합한다. 메뉴 제목은 기존 Typography `heading5`, 고객 지원은 `heading9`를 사용하며 미사용 `navigationHeading`·`navigationHeadingKr` variant와 토큰·스토리를 제거했다. 광고 제목은 두 presentation에서 `navigationPromoTitle`을 사용하고 PC·모바일 크기를 24px로 맞췄다.

`AppLayout`이 메뉴 열림을 소유하고 기존 `SiteHeader`의 `onMenu`로 `MenuDrawer`를 연다. `MenuDrawer`의 `close` 계약은 유지하며 `isLoggedIn?: boolean`을 전달해 상단 로그인/회원가입 링크를 마이페이지 링크로 전환한다. 닫힌 Drawer는 마운트 해제되므로 다시 열면 첫 화면으로 초기화된다.

첫 화면의 Best와 런칭캘린더는 직접 이동하며 Men·Women·Shoes·Explore는 웹 `megaMenus`의 그룹과 링크를 상세 화면으로 표시한다. 공통 Accordion을 `multiple={false}`로 재사용해 첫 그룹을 펼친다. 다른 그룹을 열면 기존 그룹을 닫고, 열린 그룹을 다시 누르면 모두 닫는다. 상세 화면에는 배너를 표시하지 않으며 Sale은 빨간색으로 표시한다. 화면 전환 후 layout effect에서 스크롤과 포커스를 이동하고, 뒤로가기는 선택했던 카테고리 버튼에 포커스를 돌린다. Base UI Drawer의 포커스 가두기, Escape, 배경 스크롤 잠금과 닫기 후 포커스 복귀를 유지한다.

고객 지원 영역은 콘텐츠 뒤에 검은 배경으로 배치하며 짧은 화면에서는 Drawer 내부를 스크롤한다. 마이페이지·주문/배송 조회·매장 찾기·고객센터는 Free Solid 아이콘을 사용하고 멤버십은 제공된 `/images/icon/navigation/membership.svg`를 등록된 Icon 자산으로 사용한다. 기존 Regular `faUser`를 보존하고 Solid는 `faUserSolid`로 구분한다. 상단과 본문 스타일은 Panda CSS, 문구는 Typography를 사용한다.

첨부된 두 이미지를 시각 기준으로 삼았다. Figma 원본은 연결 재인증 문제로 확인하지 못했다. Storybook에서 375px 첫 화면·Men 상세·로그인 상태, 320px 화면의 수평 넘침 없음과 내부 스크롤, 독립적인 그룹 토글·뒤로가기·Escape·닫기·재진입 초기화를 검증한다. 작업 트리 출처는 이 문서 frontmatter의 MenuDrawer, AppLayout, 아이콘 등록과 스토리 파일이다.

검증 결과: `npm run typecheck`, 변경 파일 ESLint, Panda 생성, `npm run okf:check`와 전체 작업 트리 `pendingDocs(false)` 매핑 검사, `git diff --check`를 통과했다. Storybook 브라우저에서 375px 첫 화면 및 Men 상세, 로그인 상태, 메뉴 그룹 독립 토글·뒤로가기 포커스·Escape·닫기·재진입 초기화를 확인했다. 320×568 화면의 Drawer clientWidth와 scrollWidth가 모두 305px로 같고 내부 세로 스크롤을 확인했다. 데스크톱 SiteHeader MenuComposition 스토리의 메뉴 표시와 키보드 포커스도 확인했다. Figma 원본과의 일치 검증은 수행하지 않았다.
모바일 전체 메뉴의 비로그인 헤더는 `HeaderAuthLink`를 재사용해 로그인(`/login`)·Divider·회원가입(`/signup`)을 각각 표시한다. 선택적 `onNavigate` 콜백으로 어느 링크를 선택해도 메뉴를 닫는다. 로그인 상태에서는 마이페이지 링크를 유지한다.

## 마이페이지 러닝세션 신청내역

메인 메뉴와 하위 페이지 공통 메뉴의 명칭·주소는 러닝세션 신청내역, `/mypage/event-entries`로 일치한다. 실제 화면과 경로 미리보기는 `RunClubPage`를 사용하고 기존 `MyPageStatusPage`의 이벤트·대회 신청 임시 분기는 제거했다. Storybook은 `PAGES/MYPAGE/RunClub/List`에 목록·빈 목록·모바일 목록을, `PAGES/MYPAGE/RunClub/Detail`에 Open·Closed·Upcoming과 모바일 상태·대형 화면 스토리를 제공한다. 두 CSF 파일은 `src/stories/features/run-club/RunClubPreview.tsx`를 공유해 플랫폼·AppLayout·데모 세션 구성을 유지한다. IA 200·258의 PC·모바일 링크는 `pages-mypage-runclub-list--list`·`pages-mypage-runclub-list--mobile-list`, 259는 `pages-mypage-runclub-detail--open`·`pages-mypage-runclub-detail--mobile-open`을 사용한다. IA 200을 기존 런클럽 목록과 동일한 완료 상태로 연결한다.

타입 검사, 변경 범위 ESLint, Storybook 빌드와 생성된 `index.json`의 네 미리보기 ID·분류 일치를 확인했다. OKF 작업 트리 매핑 검사도 통과했다. 브라우저 상호작용 검증은 수행하지 않았다.

## 러닝세션 모바일 디자인 (2026-10-15)

사용자가 제공한 모바일 이미지 8장을 기준으로 구현했다. Figma 4064:6604·6687·6728·6836·6947·7062는 재인증 오류로 읽지 못했으며 사용자가 첨부 이미지 기반 구현을 명시적으로 선택했다. 기존 세션 목 데이터와 PC의 4열 목록·2열 상세·추천 상품 영역을 유지한다. 모바일 목록 스토리는 3개 세션을 제공하며 실제 페이지는 전달된 전체 세션을 표시한다. 공통 헤더·푸터의 기존 아이콘·사업자 문구 등은 이번 작업 범위에서 변경하지 않는다.

모바일 목록은 16px 제목 여백, 필터·신청내역 링크의 같은 행 배치, 화면 너비의 정사각형 이미지, 20px 카테고리 배지, 이미지 아래 제목·일정으로 구성한다. 카드 자세히 보기 버튼은 모바일에서 숨기고 이미지 링크로 상세에 진입한다. 빈 목록은 340px 높이의 중앙 상태 문구와 추가 하단 여백 없는 구성을 사용한다. 상세는 이미지→세션 정보→안내 사항→회색 세션 안내 영역 순서다. 모바일에서 PC 추천 상품과 이미지 영역 placeholder를 숨긴다.

`RunClubFacts`는 hero·guide 두 variant와 label/value/detail/mobileOnly 데이터로 의미 있는 dl/dt/dd 구조를 재사용한다. `DescriptionList`의 고정 글꼴·색상·행 구조와 안내 표의 구분선 계약이 달라 공통 컴포넌트 확장 대신 feature 내부에 두었다. `RunClubApplyButton`은 기존 공통 Button을 재사용해 open/closed/upcoming의 문구·disabled 계약을 한곳에서 소유한다. `RunClubMobileActionBar`는 16px 좌우 여백·44px 버튼·safe-area·fixed 위치를 소유하고 클릭 콜백은 DetailPage가 전달한다. 인접 푸터 아래 여백으로 마지막 콘텐츠가 고정 바에 가려지지 않게 한다.

component-reusability 점검: 설치된 Base UI 1.8.0의 전체 package exports를 확인했다. 기존 Button 및 ModalDialog 래퍼를 재사용한다. 단일 필터 선택에는 기존 aria-pressed 버튼 계약을 유지하며 새로운 Tabs/ToggleGroup이나 의존성 업그레이드는 추가하지 않는다. 표·안내 문구에는 native dl·aside·ul을 유지하고 배치에는 Panda JSX, 상태 스타일에는 cva를 사용한다. 새 공유 Typography sessionOverlay는 PC heading6/모바일 32px, sessionPosterTitle은 PC 96px/모바일 42px·line-height 1.05·letter-spacing -0.04em으로 정의했다. 모바일 대응 스토리를 추가했고 다른 문구에는 기존 Typography variant와 mo를 재사용한다.

검증: Panda 생성, TypeScript, 변경 범위 ESLint, Next.js production build, Storybook build, 기존 App Router 회귀 테스트 2개, OKF 작업 트리 매핑 검사를 통과했다. 브라우저에서 375px 목록의 정사각형 이미지·필터 선택(로드 1개)·빈 상태(footer top 약 614px), 상세 신청 안내 모달 열기·닫기·포커스 복귀, 모집 마감·신청 예정 버튼 disabled 상태를 확인했다. 320px 목록의 clientWidth·scrollWidth는 모두 305px이며 수평 넘침이 없었다. 1600px PC 목록은 8개 카드·4열·3:4 이미지 비율을 유지했다. 기존 목 데이터 날짜·장소를 사용하며 원본 Figma와의 픽셀 일치를 주장하지 않는다.

## RunClub 재사용·조합 재점검 (2026-10-15)

사용자가 지정한 `src/components/features/run-club/`를 component-reusability 기준으로 점검했다. 앞선 staged 변경은 보존한다.

| 대상                                                | 조치 | 책임·유지 계약                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DetailPage → DetailLayout                           | 개선 | Page는 세션 조회·정보 행 준비·모달 상태·콜백을 소유한다. Layout의 hero/guide/desktopContent/mobileAction/applicationNotice 슬롯이 main의 DOM 순서, 모바일 푸터 아래 92px+safe-area 여백, PC 전용 콘텐츠 표시를 소유한다.                                                                                                                                    |
| Header → Filters                                    | 개선 | Filters는 filter/onFilterChange로 제어하며 120px PC 버튼·32px 모바일 버튼·두 플랫폼 문구·aria-pressed·group 이름을 소유한다. 필터 적용 상태는 Page에 남긴다.                                                                                                                                                                                                |
| Hero·Guide·Recommendations·SessionImage             | 개선 | Grid·Box·Center의 단일 배치 스타일은 JSX props로 옮긴다. PC 72px/모바일 40px 여백과 60px·48px·32px 간격을 보존한다. selector가 있는 포스터·안내 콘텐츠와 이미지 css, 슬라이드의 !important 계약, Facts의 hero/guide cva는 유지한다.                                                                                                                         |
| Facts·ApplyButton·MobileActionBar·ApplicationNotice | 유지 | 표의 typed row/variant, 신청 상태별 문구·disabled, fixed CTA, 기존 ModalDialog의 포커스·닫기 책임이 명확하다. 다른 feature 소비자가 없어 공용 atom/organism으로 승격하지 않는다.                                                                                                                                                                            |
| Typography                                          | 개선 | sessionFactBody는 PC 16px/모바일 14px·행간 1.6, sessionGuideBody는 14px·행간 1.6, sessionNote는 PC 14px/모바일 12px·행간 1.8, sessionImagePlaceholder는 PC 28px/모바일 20px·900·상속 행간이다. 기존 본문 variant의 한글 감지에 따른 Pretendard·korean 자간, 영문의 HOKA·0 자간을 새 세션 본문 variant에서도 보존한다. 공개 스토리와 모바일 예제를 추가했다. |

Base UI 전체 exports(설치 버전 1.8.0)를 기준으로 Accordion·AlertDialog·Autocomplete·Combobox·ContextMenu·Dialog·Drawer·Menu·Menubar·NavigationMenu·Popover·PreviewCard·ScrollArea·Select·Separator·Switch·Tabs·Toast·Toolbar·Tooltip·Meter·OTPField·NumberField·Slider·Checkbox·Radio·ToggleGroup·Form 등을 대조했다. 현재 관찰된 상호작용은 필터 버튼과 신청 안내 모달이다. Button·Dialog는 설치 버전에서 지원하며 기존 공통 Button·ModalDialog 래퍼를 재사용한다. 단일 선택 필터는 native 버튼의 aria-pressed 및 group 계약으로 충분해 Tabs·ToggleGroup으로 교체하지 않는다. dl·aside·ul에는 추가 Base UI가 필요 없다. 의존성 업그레이드가 필요한 후보는 없다.

재점검 검증: Panda 생성·타입 검사·변경 범위 ESLint·Next.js production build·Storybook build·App Router 회귀 2개·OKF 작업 트리 매핑·git diff --check를 통과했다. 브라우저에서 모바일 트레일 2개/전체 3개 선택, 모달 확인 후 신청 버튼 포커스 복귀, 320px clientWidth=scrollWidth=305px을 확인했다. 375px 상세는 360px 정사각형 이미지와 높이 93px 고정 바를 유지하고 본문 14px/22.4px·안내 12px/21.6px 및 Pretendard를 확인했다. PC 상세는 640px 두 열·72px 상하 여백, 안내 두 열, 모바일 바 display:none, 본문 16px/25.6px, placeholder 28px/900을 확인했다.

## 레이아웃 JSX와 모달 액션 슬롯 (2026-10-16)

Signup·Home·Locales·RunClub 상세·Notices·상품 지원/배송 영역·이미지 뷰어의 단일 배치 스타일은 Panda Box/Stack JSX props로 표현한다. main/section 의미, 기존 너비·간격·반응형 조건, 이미지 뷰어의 키보드 처리와 런클럽 모바일 고정 바에 필요한 인접 footer 여백을 유지한다.

RunClubApplicationNotice, MyPageReviews, MyPageProfile의 탈퇴 확인, MyPageAddresses의 삭제 확인, MyPage의 로그아웃 확인, PasswordResetCompleteModal, IdConfirmationModal, AccountLockedContent의 액션은 ModalDialog의 footer 슬롯이 렌더링한다. 본문은 스크롤 영역에 남고 액션은 공통 고정 푸터 배치·여백을 따른다. 두 버튼을 담는 HStack/Flex는 w=100%로 영역을 채우며 아이디 확인의 모바일 세로 배치를 유지한다. 기존 저장 검증·상태 변경·닫기·이동 콜백과 공통 Dialog의 포커스/키보드 책임을 유지한다. 본문에서 푸터로 이동하면서 공통 footer의 여백이 적용되는 것은 의도된 변경이다.

브라우저에서 계정 찾기 모달 3종의 PC/모바일 footer, 리뷰 필수값 검증과 저장, 배송지 삭제, 탈퇴/로그아웃 취소, 런클럽 확인 후 닫기를 확인했다. JSX 이전 후 회원가입 4개 상태와 기존 홈·상품·국가 선택·마이페이지·런클럽·배송 안내의 DOM/좌표 비교도 통과했다.

회원가입의 주소 찾기는 기능 내부 `AddressSearchModal`로 분리했다. open·postalCode·address·변경 콜백·idPrefix를 받는 controlled API로 회원가입 데이터 타입에 의존하지 않는다. 현재 수동 입력 안내와 기존 label/id·입력 즉시 반영·확인 시 닫기를 유지하고 확인 버튼은 ModalDialog.footer에 둔다. 이후 공용 팝업 작업에서 organisms/Address로 승격하고 마이페이지에도 연결했다. 현재는 주소 검색 서비스 연동을 제공하지 않는다. Registration Storybook의 AddressSearch·MobileAddressSearch는 부모 입력 상태를 함께 제어한다.

## 기능별 모달 구성 분리 (2026-10-16)

MyPage의 로그아웃, 배송지 삭제, 탈퇴 확인/완료, 리뷰 편집은 각각 MyPageLogoutDialog·MyPageAddressDeleteDialog·MyPageWithdrawalDialog·MyPageWithdrawalCompleteDialog·MyPageReviewDialog로 분리한다. 모달은 controlled open·표시 값·콜백만 받으며 목록 삭제, 로그아웃, 탈퇴 단계 전환, 리뷰 검증/저장과 상태 수명은 기존 부모가 소유한다. 문구·입력 label·Dialog 크기·footer 버튼 배치를 유지한다.

PhoneVerificationDetailDialog는 상세 안내 프레임과 알뜰폰 사업자 데이터·구분선 스타일을 소유한다. 부모는 detail 선택 상태와 닫기 콜백을 전달한다. 기존 모바일 fullscreen 조건을 유지하며 알뜰폰 확인 버튼은 ModalDialog.footer로 옮겨 공통 고정 푸터 계약을 따른다. PasswordResetCompleteModal과 RunClubApplicationNotice는 이미 독립된 모달로서 유지한다. 당시에는 기능 내부 조합으로 유지했다. 이후 로그아웃과 공통 확인·취소 표현은 위의 대분류 간 공용 팝업 작업에서 공용화했다.

브라우저에서 리뷰 필수값 검증/저장, 배송지 삭제, 탈퇴 취소 및 확인→완료 안내 닫기, 로그아웃 취소, 런클럽 확인 닫기를 확인했다. 1920/375px 알뜰폰 안내의 사업자 3개 그룹과 footer 확인 닫기도 확인했다.

런클럽 목록·상세 스토리는 RunClubPreview를 공유하며, 목록은 `pages-mypage-runclub-list--list`, 상세 기본은 `pages-mypage-runclub-detail--open`으로 접근한다. IA 200/258/259 미리보기도 새 분류를 사용한다.

기능별 JSX·모달 분리 구현은 자체 파일에 배치와 안내 문구를 두고 기존 부모가 제어하는 값/콜백을 받는다. 계정 잠금 화면은 중복 배경 래퍼 없이 공통 ModalDialog의 backdrop·포커스 처리를 사용한다. 가입 주소 모달의 확인 액션과 각 기능의 모달 액션은 footer 슬롯을 사용한다.

## Typography 스크린 리더 전용 옵션 (2026-10-19)

추가 적용: `src/components/common/organisms/Search/SearchCategorySelect.tsx`의 검색 범위 레이블도 `<Typography as="span" srOnly>`로 통일하고 중복 숨김 CSS를 제거했다. 기존 label/select 연결과 선택 이벤트는 유지한다. 타입 검사·해당 파일 ESLint·Prettier 통과. 브라우저·실제 스크린 리더 검증은 미실행이다.

`Typography`는 선택적 boolean `srOnly`를 제공한다(기본값 false). `<Typography as="h1" srOnly>`는 Panda의 `css({ srOnly: true })`로 시각적으로 숨기면서 제목 의미와 스크린 리더 접근을 유지한다. 숨김 클래스는 typography recipe와 독립적이므로 unstyled·명시적 variant 모두에 적용된다. prop은 내부에서 소비하고 DOM에는 전달하지 않는다. 기존 className·네이티브 속성과 web/mo 선택 계약을 유지한다.

작업 트리 출처는 `src/components/common/atoms/Typography/Typography.tsx`, `src/components/features/product/ProductDetailImageViewer.tsx`, `src/stories/components/common/atoms/Typography/Typography.stories.tsx`다. 상품 이미지 뷰어 제목에 적용하고 ScreenReaderOnly 스토리에서 Controls로 숨김을 전환할 수 있다. Panda 생성·전체 타입 검사·변경 TSX ESLint 통과. 브라우저·실제 스크린 리더 검증은 수행하지 않았다.

## Typography unstyled의 명시적 tone (2026-10-19)

`variant="unstyled"`(기본값)에서도 명시한 `tone`은 색상만 적용한다. tone을 생략하면 상위/네이티브 색상을 보존한다. 글꼴·크기·굵기·행간은 그대로 유지하고 weight는 계속 생략한다. web/mo에서 unstyled가 선택될 때도 동일하다. 색상 매핑을 typographyTones로 공유하며 기존 명시적 variant의 색상 계약을 유지한다. NotFoundPage의 tertiary 색상 선언을 `tone="tertiary"`로 이전하고 m=0을 유지했다.

작업 트리 출처: `src/components/common/atoms/Typography/Typography.tsx`, `src/components/features/not-found/NotFoundPage.tsx`, `src/stories/components/common/atoms/Typography/Typography.stories.tsx`. UnstyledTone 스토리는 상위 글꼴·크기·굵기를 상속하면서 tone 지정/생략 시 색상을 비교한다. 브라우저 시각 검증은 수행하지 않았다.

## Features 재사용성과 JSX 표현 점검 (2026-10-19)

component-reusability 스킬로 `src/components/features/`의 168개 TSX를 조사하고 사용자 요청에 따라 동작을 보존하는 표현 개선을 적용했다. 동일한 web/mo 59곳을 단일 variant로 통합하고, 텍스트 span/p/h1~h6 94곳을 의미 태그·속성·기존 className을 유지한 Typography로 이전했다. 기존 타입 선언을 유지하기 위해 이 이전은 unstyled를 사용하며 임의의 유사 variant를 대입하지 않는다.

단일 사용 css 67곳(네이티브 구조 요소 56곳·기존 Panda 요소 11곳)을 Box/Flex/Grid/Stack/HStack props로 옮기고 기존 선택자는 css prop으로 유지했다. 무스타일 구조 HTML과 상위/공유 스타일을 사용하는 요소, li/dt/dd·폼 컨트롤·표·SVG·장식 span은 유지했다. Grid/Stack의 추가 gap은 원래 값에 맞췄고 기존 Grid가 제공하던 8px gap도 보존했다. 기본 display 중복 5곳을 제거했다. styled.button·styled.label은 네이티브 button/label과 Panda css로 바꿔 타입·htmlFor·이벤트·스타일 계약을 유지했다. 기존 Panda 태그를 무스타일 HTML로 되돌리는 정리는 수행하지 않았다.

Base UI 1.8.0의 package exports 전체를 공식 [컴포넌트 카탈로그](https://base-ui.com/react/overview/quick-start)와 대조했다. 공지사항은 openIndex·aria-expanded·조건부 본문을 직접 관리하므로 [Accordion](https://base-ui.com/react/components/accordion) 재사용 후보이며 설치 버전에서 지원한다(업그레이드 불필요). 공통 Accordion의 Header/Trigger/Panel과 구분선·초기 PC 열림·모바일 닫힘·더보기 계약을 함께 검증할 별도 변경으로 남겼다. role=status/alert 안내, 파일 input/label, 상품 Radio 래퍼와 이미지 뷰어 Escape 처리는 각각 네이티브 의미·기존 공용 상호작용을 유지한다. 정적 마크업에 새 Base UI를 추가하지 않았다.

분리 후보는 장바구니의 목록/합계/추천 영역, 런칭 캘린더의 필터/대표 상품/카드 레일, IA 대시보드의 요약/필터/표 영역이다. 상태와 정책은 기존 부모에 유지하며 여러 기능의 같은 계약이 확인되기 전까지 공용 컴포넌트로 승격하지 않는다. 기존 CheckoutLayout/Fields/Summary 및 상품·런클럽의 기능 내부 분리는 유지했다.

검증: Panda 생성, Features ESLint, 전체 타입 검사와 Next production build, Storybook production build를 실행했다. 변경 전 스냅샷 43개 파일의 JSX 976개를 정적으로 대조해 기존 Grid의 gap 보존을 보완했다. 대표 6개 컴포넌트(CheckoutLayout, CheckoutSummary, ProductInformation, ProductDetailDeliveryContent, ProductDetailReturnGuide, RunClubSessionNotes)의 PC/모바일 SSR 12건은 class 속성을 제외한 마크업이 일치했다. SSR 비교는 Next Link를 anchor로 대체하므로 실제 라우팅 검증을 포함하지 않는다. Storybook은 use client directive 및 번들 크기/타이밍 경고와 함께 빌드됐다. 브라우저 픽셀 비교·전체 상호작용 검증은 수행하지 않았다. 작업 트리 출처는 frontmatter의 해당 Features 경로다.

## Components 재사용성과 JSX 표현 점검 (2026-10-19)

component-reusability 스킬로 `src/components/common/`의 213개 TSX를 점검하고 동작을 보존하는 표현 개선을 적용했다. 텍스트 50곳의 span/p/h1~h6는 Typography unstyled와 원래 as로 이전했고 기존 스타일·이벤트·접근성 속성을 유지했다. 동일 web/mo 2곳을 variant로 통합했다. Typography 자체 API와 기존 타입 스케일은 변경하지 않았다.

단일 사용 css 86곳(네이티브 구조 요소 64곳·기존 Panda 요소 22곳)을 Box/Flex/Grid/Stack/HStack/VStack props로 이전했다. 선택자와 복합 상태는 css prop, 공유 클래스와 변형은 기존 recipe에 유지했다. SectionHeader의 고정 flex 배치와 FormField boxed의 column·7px gap은 JSX로 옮기고 divider·spacing·invalid·disabled 변형은 recipe에 남겼다. Fieldset legend는 Box as=legend로 padding·bold를 표현하되 기존 조건부 숨김 CSS는 유지한다.

추가로 Box display=grid 2곳은 Grid gap=normal, Box display=flex 1곳은 Flex로 바꿨으며 기존 primitive의 중복 display 1곳을 제거했다. 새 Grid/Stack 계열의 기본 gap·정렬은 기존 값과 같도록 명시했다. MegaMenuAD의 styled(Link)·styled.img, MenuDrawerUtilityLinks의 styled(Link)는 Next Link/네이티브 img와 Panda css로 통일했다. href·onClick·className·desktop/mobile 표현은 유지했다.

무스타일 구조 div·section과 공유 스타일/상위 선택자를 사용하는 요소는 그대로 둔다. 아이콘·툴팁·진행 표시·Base UI render 슬롯의 span, 표·폼 컨트롤, li 12개·dt 7개·dd 7개와 SVG·motion 요소를 보존했다. Card.Description·EmptyState.Description의 p는 선택적인 children과 네이티브 props 전달 계약을 유지하기 위해 그대로 둔다. 기존 Panda 태그를 무스타일 HTML로 되돌리는 정리나 새 DOM 래퍼 추가는 수행하지 않았다.

검증: Panda 생성, 전체 타입 검사, Components ESLint, 변경 파일 Prettier, Next production build와 Storybook production build를 실행했다. 임시 TypeScript AST 비교에서 변경 65개 파일의 JSX 665개를 원래 의미 태그·속성과 css/recipe/JSX props·primitive 기본값을 해석해 대조했고 차이가 없었다. JSX 내부 표현식은 하위 JSX를 따로 비교하는 정적 검사이며 계산된 브라우저 CSS 검증을 대신하지 않는다. Button·Fieldset 일반/숨김·SectionHeader·FormField 기본/boxed error·TextInput·DataTable·StatusMessage·Tag·MetricGrid·MegaMenuAD PC/모바일·MenuDrawerUtilityLinks·FooterLegalLinks의 PC/모바일 SSR 30건은 class 속성을 제외한 마크업이 일치했다. Next Link는 anchor 대역이므로 실제 라우팅 검증은 포함하지 않는다. Storybook의 use client directive 및 번들 크기/타이밍 경고는 남았다. 브라우저 픽셀 비교·전체 키보드/포커스 회귀는 수행하지 않았다.

상호작용 유지 판단과 후속 재사용 후보는 [Organisms 기록](organisms.md#components-점검-후-재사용-판단-2026-10-19)을 참고한다. 작업 트리 출처는 frontmatter의 관련 Components 경로다.

## 단일 자식 선택자의 스타일 소유권 (2026-10-19)

RecommendedSearches의 유일한 ol에 적용하던 부모 `& ol`의 counterReset=item을 `<Box as="ol" counterReset="item">`로 이전했다. ol/li 의미·순서와 검색 클릭 콜백은 유지한다. mapped li의 justifyContent·gap과 li::before의 counterIncrement·content도 각 네이티브 li의 Panda css/_before로 이전했다. button 규칙은 기존 부모 선택자로 유지한다. 작업 트리 출처는 `src/components/common/organisms/Search/RecommendedSearches.tsx`와 `.codex/skills/component-reusability/SKILL.md`다.

스킬은 단순 자식 선택자의 소유자가 하나의 로컬 JSX이고 해당 요소가 독립적으로 소유할 스타일이면 직접 적용하도록 정리했다. map으로 여러 DOM을 생성해도 동일한 JSX 소유자면 이전할 수 있고, 자체 before/after 스타일도 함께 옮길 수 있다. 조건부/반응형 분기·외부 children·경쟁 스타일을 확인하며 태그·counter 범위/순서·유효한 cascade를 보존해야 한다. 다른 소유자/외부 children을 포괄하는 공유 규칙, 부모 상태·형제/위치 관계와 실제 CSS 상속은 일괄 이전 대상이 아니다. 반복이나 가상 요소라는 이유만으로 부모에 남기지 않는다. 타입 검사·해당 TSX ESLint·Prettier·Panda 생성 통과. 브라우저 시각 검증은 수행하지 않았다.

## Features·Components 자식 선택자 소유권 전수 점검 (2026-10-19)

현재 component-reusability 정책으로 Features 168개·Components 213개, 합계 381개 TSX를 점검했다. 단순 자식/직계 자식 및 before/after 선택자 185개를 찾고, 실제 로컬 JSX 소유자와 map·조건부 분기·커스텀 컴포넌트 경계를 검토했다. 이번 작업에서 28개 소스 파일의 단순 선택자 67개를 직접 적용하거나 중복 제거해 잔여 개수는 118개다. 렌더링되는 DOM 수가 아니라 하나의 로컬 JSX가 소유하는 스타일 계약으로 판단했다.

- 단순 로컬 적용 56개 규칙은 제목/본문 여백·자체 폰트 스타일·리스트/이미지·리뷰 항목·회원가입 진행 li와 before 등 해당 JSX에 이전했다. Typography에는 className의 Panda css, Panda 레이아웃에는 지원하는 스타일 props, 네이티브 li·strong·small·img·textarea 등에는 css를 적용했다. 옮긴 규칙과 빈 부모 css는 제거했다. 외부/변형 recipe와 경쟁하는 폰트·색상 규칙은 무조건 낮은 specificity의 일반 클래스로 바꾸지 않았다.
- RunClubFacts는 부모의 행/설명 선택자를 각 Grid 행과 dd로 옮겼다. hero/guide의 64px 열, 모바일 62px 열, gap·padding·구분선·마지막 행 테두리와 mobileOnly의 none!/grid!를 유지한다. root의 배경/여백/hero 경계 책임은 그대로 둔다.
- 이미지 뷰어 썸네일의 button·img와 aria-pressed=true 오버레이는 renderItem이 소유한 네이티브 요소로 옮겼다. CarouselPagination이 renderItem 제공 시 기본 버튼을 추가하지 않는 실제 구현을 확인했다. RunClubSessionCard의 이미지 크기·objectFit는 Next Image의 className에 직접 적용했다. ProductDetailMobileGallery/ViewerGallery의 중복 img 선택자는 ProductDetailImage가 이미 동일한 display/block·100% 너비·auto 높이를 소유하므로 제거했다.
- 자체 before·상태는 필요에 따라 _before 또는 자기 자신을 지정하는 선택자로 유지한다. counter·순서·선택 상태를 바꾸거나 DOM 래퍼를 추가하지 않는다. native li/dt/dd 제외와 무스타일 구조 HTML 유지 기준도 계속 적용한다.

유지한 118개 단순 규칙에는 여러 로컬 소유자에 걸친 공통 문서/표 스타일, ContentLayout·SearchSuggestions·Terms의 외부/공용 자식 계약, Button·Select·Icon 등 공통 primitive 내부 스타일/variant override, 반응형·관계 선택자와 결합된 규칙이 포함된다. 예를 들어 ExploreHub hero의 span 규칙은 ButtonLink 내부 span에도 적용되므로 로컬 eyebrow 하나로 축소하지 않았고, h2의 반응형 규칙도 한 그룹으로 유지했다. 수선 안내의 nth-child 배치, 표의 행/열 관계, 역할·data 상태를 활용한 선택자는 무조건 삭제하지 않는다. CSS 상속 자체를 선택자 이전과 혼동하지 않는다.

검증: Panda 생성·전체 타입 검사·양쪽 폴더 ESLint·변경 파일 Prettier·Next production build·Storybook production build를 통과했다. TypeScript AST로 변경 28개 파일의 JSX 552개의 원래 의미 태그·네이티브 속성을 비교해 차이가 없었다(스타일 자체의 computed cascade 비교는 제외). SignupProgress(local/naver와 step 0~3), RunClubFacts(hero/guide 및 mobileOnly/detail), 세션 안내·포스터·주의 사항, HeaderLogo/SearchHeader, StoreResults(빈 값/매장), ProductReviews, ExploreHub, LaunchCalendar, 이미지 뷰어의 PC/모바일 SSR 46건은 class 속성 외 마크업이 일치했다. SSR은 Next Link를 anchor 대역으로 사용하므로 실제 라우팅/클릭·키보드 검증은 포함하지 않는다. 브라우저 computed CSS·픽셀 비교는 수행하지 않았다. 작업 트리 출처는 frontmatter의 관련 경로이며 이전 점검의 수치는 해당 작업 당시 기준이다.

## 다단계 자식 선택자의 로컬 소유권 (2026-10-19)

ReviewGalleryModal의 aside 아래 `& header div/small/button`, `& section div/button/.active` 6개 선택자를 정리했다. header의 정보 div는 Grid gap=1, section의 목록 div는 Flex gap=6px로 옮겼고, small 색상과 닫기 버튼 스타일도 각 JSX에 직접 적용했다. 반복 리뷰 Button의 크기·배치·테두리·색상·글자 크기는 해당 Button의 Panda className으로 옮겼다. Button 기본 recipe보다 우선하던 효과는 자체 `&&` 선택자로 보존한다. 중복된 section .active 규칙은 제거하고 기존 important 활성 클래스를 유지했다. 태그·DOM 구조·선택 조건·클릭 콜백과 모바일 조건은 바꾸지 않는다.

component-reusability의 단일 소유자 기준은 한 단계 선택자에 제한하지 않는다. `& header div`와 `& > header > div`처럼 여러 단계라도 전체 JSX 경로의 대상이 하나의 로컬 작성 노드로 확정되면 직접 적용한다. 공백 선택자는 직계 자식만 의미하지 않으므로 모든 매칭 분기와 커스텀 컴포넌트 출력까지 확인한다. 이번 추가 점검은 해당 모달 범위이며 앞선 381개 파일의 다단계 선택자까지 전수 검증했다는 뜻은 아니다.

검증: 전체 타입 검사, 해당 TSX ESLint, TSX·스킬 Prettier, Panda 생성을 통과했다. 변경 전후 TypeScript AST의 JSX 24개에서 의미 태그·네이티브 속성 차이가 없었고, 생성 CSS의 Button 자체 이중 클래스 우선순위를 확인했다. 브라우저 computed CSS·시각 비교는 수행하지 않았다. 작업 트리 출처는 `src/components/common/organisms/Product/ProductDetailSections/ReviewGalleryModal.tsx`와 `.codex/skills/component-reusability/SKILL.md`다.

## 다단계 선택자 Features·Components 재점검 (2026-10-19)

Features 168개·Components 213개, 총 381개 TSX를 TypeScript AST로 다시 조사했다. 작업 시작 시 `&`를 포함한 스타일 속성 키는 333개였으며 자체 상태·우선순위 키도 포함한 수치다. 선택자 파서로 & 이후 자식/후손/형제 결합자를 가진 키 218개와 결합자가 두 단계 이상인 키 22개를 구분하고, 중첩 css/recipe 조건과 실제 JSX·공통 컴포넌트 출력도 확인했다. 이전 한 단계 위주 집계와 모집단이 다르므로 단순 잔여 개수로 비교하지 않는다.

이번 변경은 13개 소스 파일의 부모 선택자 17개다. 14개를 실제 작성 JSX에 직접 적용하고, 중복 활성 테두리 1개와 대상이 없는 규칙 2개를 제거했다.

- StoreResults의 `& article button`과 `& article button b`를 각각 mapped Button과 b에 옮겼다. 공통 Button 내부에는 b가 추가되지 않으며 로컬 자식 하나가 대상이다. 같은 부모의 p 규칙은 주소·빈 결과 두 작성 노드를 함께 대상으로 하므로 유지했다.
- SearchSuggestions의 `& header button`은 RecentSearches에만 있는 전체 기록 삭제 Button으로 옮겼다. RecentSearches의 현재 유일한 호출자는 SearchSuggestions임을 확인했다. 그 외 두 검색 섹션의 공통 제목·목록·항목·빈 상태 규칙은 공유 관계를 유지한다.
- ProfileQuestionGroup·OrderStatusTracker의 중첩 `&&` 아래 small/a 색상도 각각 로컬 Typography와 Link로 옮겼다. MegaMenuList의 링크 배치·자체 hover/focus 스타일은 mapped Link로 옮기고, 상위 링크의 상태에 의존하는 sale 자식 색상은 관계 선택자로 유지했다.
- ProductReviews 이미지 버튼, ReviewGalleryModal의 이미지 선택 Button, SearchCategorySelect의 Select, SearchForm의 TextInput/placeholder, SearchCollectionLinks의 mapped Button/마지막 구분선, 휴대폰 인증의 알뜰폰 상세 Button에 스타일을 직접 적용했다. 커스텀 컴포넌트는 className 전달 위치를 확인하고 공통 recipe보다 우선하던 선언은 자체 `&&`로 보존했다. 마지막 구분선은 동일 Button의 _last로 유지하며, 썸네일 활성 important 클래스·모바일 크기·클릭 조건은 유지한다. 휴대폰 상세 공통 class의 다른 소비자에는 justifySelf를 추가하지 않았다.
- ExploreDetailPage의 콘텐츠 section에는 ul/a 및 이를 출력하는 자식이 없으므로 해당 두 규칙을 제거했다. ContentLayout 외곽의 header나 바깥 ButtonLink를 잘못 대상으로 간주하지 않았다.

두 단계 이상인 22개 중 3개를 옮기고 19개는 다음 근거로 유지했다. 깊이가 깊다는 이유로 제외한 항목은 없다.

| 유지 영역                                                    | 선택자 키 수 | 근거                                                                                                                                                           |
| ------------------------------------------------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DesignGuideTypography, ButtonDocs, DataTable, SizeGuideTable | 11           | 여러 작성 셀/표가 공유하거나 외부 children, rowspan, 행·열·짝수·형제 관계를 표현한다. SizeGuideTable의 두 번째 헤더 행도 네 개의 서로 다른 th를 대상으로 한다. |
| IconButton의 SVG fill/stroke                                 | 2            | 호출자가 제공하는 아이콘 내부의 여러 도형을 대상으로 하는 공용 계약이다.                                                                                       |
| CarouselViewport, Terms                                      | 2            | Swiper/외부 children과 Checkbox 라벨 내부의 외부 문구 전체에 적용하는 계약이다.                                                                                |
| Button의 iconOnly 내부 span 경로                             | 1            | 공용 Button의 조건부 iconOnly 슬롯 계약이다. 부모 조건과 서로 다른 frame/content 소비자를 분리하는 API 변경은 이번 스타일 이전 범위에 포함하지 않는다.         |
| FooterLegalLinks                                             | 1            | 여러 문구·링크 작성 노드가 공유하는 폰트 상속 규칙이다.                                                                                                        |
| MegaMenuList                                                 | 1            | 링크 hover/focus와 sale 자식 사이의 상태 관계를 표현한다.                                                                                                      |
| SignupTermsStep                                              | 1            | 서로 다른 세 Terms 인스턴스의 Checkbox 내부 라벨을 함께 대상으로 한다.                                                                                         |

검증: Panda 생성·전체 타입 검사·변경 TSX ESLint·Prettier·최종 소스의 Next/Storybook production build·git diff --check 통과. OKF 소스 매핑 누락도 없었다. TypeScript AST로 13개 파일의 JSX 164개를 비교해 의미 태그·네이티브 속성 차이가 없었다. PC/모바일 SSR 28건(선택된 질문, 주문 조회, Sale/일반 메뉴, 리뷰, 검색 입력·카테고리·기획전, 검색어 있음/없음, 매장 있음/없음, 휴대폰 약관 오류 유무, Explore fallback)은 class 이외 마크업이 일치했다. SSR의 Next Link·navigation은 대역을 사용했으며 모달 열린 상태·실제 이벤트·브라우저 computed CSS·시각 동일성은 검증하지 않았다. 작업 트리 출처는 frontmatter의 이번 관련 경로다.

## 가입·인증 공통 폼 레이아웃과 내부 구성 (2026-10-19)

`AccountFormLayout`은 약관동의·휴대폰 인증·회원 정보/부가 정보의 제목과 설명 영역을 소유하며 main·중앙 폭 제한은 공통 `AccountPageLayout`에 위임한다. 공개 props는 `title`, 선택적 `description`, `contentWidth`(기본 420px, 인증 568px), `fillMobileViewport`, `children`, `dialogs`, `actions`, `actionsSpacing`다. 제목은 `Typography as="h1" web="heading7" mo="heading5"`로 통일하고 제목 영역과 첫 본문 사이를 웹 40px·모바일 32px로 둔다. 설명이 있으면 제목 아래 12px에 배치하며 설명까지 포함한 영역 다음에 공통 간격을 적용한다. 외곽 패딩과 약관동의만 사용하는 모바일 화면 최소 높이는 기존 값을 유지한다. dialogs는 중앙 폭 제한 밖 main 내부에 조합한다. 기존 SignupLayout·ContentLayout·다른 인증 화면은 변경하지 않았다.

약관동의는 `SignupTermsAgreementList`, 휴대폰 인증은 `PhoneVerificationAgreements`·`PhoneInformationFields`·`VerificationCodeFields`, 회원가입은 `RegistrationIdFields`·`RegistrationEmailFields`·`RegistrationPersonalFields`·`RegistrationAddressFields`·`RegistrationAdditionalFields`로 표현 책임을 분리했다. 반복 입력과 수신 동의 행은 기능 내부 `RegistrationField`·`RegistrationPreferenceRow`가 담당한다. 회원가입 약관은 전체 동의·strong Divider·개별 약관 목록을 내부 Stack gap 16px로 한 그룹에 묶어 외부 제목 간격 40/32px가 항목 사이에 중복 적용되지 않게 한다. 등록 폼 필드의 분리용 DOM 래퍼는 추가하지 않고 기존 form·Stack 자식 순서, 필드 ID, 오류 연결, disabled 상태, 약관 상세·주소 모달 계약을 유지한다. Content가 폼·섹션·버튼·모달을 조합하고 상태·검증·라우팅은 기존 Page에 남는다. 타입은 기능 내부 types 파일로 옮겼으나 기존 Content의 타입·상수 export 경로는 유지한다. 휴대폰 약관 소제목의 기존 작업 트리 수정(web heading9/mo heading7)도 유지했다.

검증: Panda 생성, 전체 타입 검사, 변경 파일 ESLint·Prettier, Next.js 및 Storybook production build, 기존 폼·계정 복구·이메일 테스트 38개가 통과했다. Edge headless에서 Storybook 21개 상태/상호작용을 확인했다. 13개 레이아웃 상태는 웹/모바일 간격 40px/32px, 한국어 제목 28px/22px·굵기 900, 폭 제한 420px/568px, 단일 main/h1과 설명문 간격 12px를 검증했다. 나머지는 웹/모바일 약관 이전 버전 선택·닫기, 필수 인증 약관 오류·전체 동의, 회원 정보 비밀번호 검증과 이메일 중복확인·주소 모달 입력·부가 정보 전환이다. 기존 데스크톱 약관 스토리의 닫힌 상세 팝업 참조를 새 이전 약관 팝업을 기다리는 방식으로 수정한 뒤 재검증했다. 계정 잠금 해제 웹·부가 정보 모바일 스크린샷도 확인했다. Storybook의 기존 tertiary 텍스트 색 대비 경고와 의존성 use-client 번들 경고는 이번 구조 변경에서 수정하지 않았다. 출처는 frontmatter에 기록한 작업 트리 경로다.

### AccountFormLayout 공통 액션 영역 (2026-10-19)

`actions?: ReactNode` 슬롯은 제목/본문과 동일한 폭 제한 안에서 children 다음에 렌더된다. 레이아웃이 동일 너비 2열·버튼 사이 8px Grid를 소유하며 각 feature는 버튼의 문구·variant·콜백을 전달한다. `actionsSpacing`의 기본값 `default`는 본문 아래 32px, `compact`는 24px다. 약관동의는 기본값으로 취소/확인, 회원 정보·부가 정보는 compact로 취소/다음을 전달해 기존 실효 간격(Stack gap 16px + 버튼 영역 margin 8px)을 유지한다. 액션이 없는 휴대폰 인증은 인증 요청·확인 버튼을 기존 폼 내부에 둔다.

회원가입 form은 `id="registration-form"`을 유지 식별자로 사용하고 레이아웃 액션의 submit 버튼은 `form="registration-form"`으로 연결한다. 버튼이 폼 밖에 있어도 기존 onSubmit·noValidate와 Enter 제출을 유지하며, 레이아웃은 폼 상태나 제출 정책을 소유하지 않는다.

검증: Panda 생성·타입 검사·변경 파일 ESLint·Prettier·Next.js production build 통과. 웹/모바일 Storybook 12개(약관 4개, 회원가입 8개)에서 간격·동일 너비·2열/8px gap과 submit.form 연결 및 기존 팝업·비밀번호·이메일/주소 입력 흐름을 확인했다. 별도 브라우저 검사로 웹/모바일 Enter 제출이 기존 검증 핸들러를 실행하는 것도 확인했다. 관련 출처는 AccountFormLayout, SignupTermsContent, RegistrationContent와 세 파일의 기존 Storybook 검증 경로다.

## 유사 화면의 레이아웃 그룹 공통화 (2026-10-19)

Features의 main·폭 제한·제목/본문 구조와 기존 layouts를 점검한 뒤 중앙 정렬 계정 화면·주문 화면·사이드바 화면을 공통화했다. 상태·검증·데이터·라우팅은 각 feature에 유지한다.

| 그룹             | 공통 구성과 적용 화면                                                                                                                                                                | 유지 계약                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| 계정 중앙 프레임 | `AccountPageLayout` → LoginLayout, SignupLayout, 계정 찾기, 비밀번호 재설정, 본인인증, 잠금 해제 완료, 가입 완료, 기존 AccountFormLayout의 약관동의·휴대폰 인증·회원 정보: 10개 화면 | main/내부 div·section 2단 구조, 기존 폭 420/500/568px·외곽 패딩·최소 높이·제목 크기/간격·완료 안내 배치 유지     |
| 주문 프레임      | `OrderPageLayout` → 장바구니와 CheckoutLayout의 주문/결제·주문완료                                                                                                                   | 1100px 폭, 웹/모바일 외곽 패딩, 제목과 주문 단계의 header, 단계 1/2/3 및 모바일 숨김 유지                        |
| 사이드바 프레임  | `MyPageFrame` → 기존 `SidebarNavigationLayout` 조합으로 주소·프로필·쿠폰·리워드·리뷰·상품 이용내역에 적용                                                                            | 데스크톱 180px 사이드바·50px gap·상단 70px/하단 120px, 마이페이지의 모바일 무여백·숨김 메뉴·Breadcrumb 순서 유지 |

`AccountPageLayout`은 `children`, `contentWidth`(기본 500px), `contentAs`(div/section), `contentLabelledBy`, `fillMobileViewport`, `outsideContent`, `pageCss`, `contentCss`를 받는다. 기본 외곽은 기존 AccountFormLayout과 같은 웹 상단 96px·좌우 20px·하단 80px, 모바일 상단 40px·좌우 16px·하단 32px이다. 기능별 차이는 타입이 지정된 `pageCss`·`contentCss`에 `css.raw` 객체를 전달해 보존한다. 공통 기본 스타일과 호출부 차이를 하나의 `css(...)`에서 병합하며, 호출부 `css.raw`는 Panda 정적 추출 대상이다. 모달/완료 안내는 폭 제한 밖 main 내부 `outsideContent`로 전달한다. 추가 DOM 래퍼나 client 경계는 만들지 않는다.

제목·진행 단계는 LoginLayout·SignupLayout에 남고, AccountFormLayout의 공개 제목·설명·actions 계약도 유지한다. 비밀번호 재설정·본인인증·완료 화면의 서로 다른 제목이나 안내 배치는 해당 feature가 소유한다. 가입 완료는 기존 모바일에서도 상단 96px·하단 124px을 쓰므로 공통 모바일 기본값을 명시적으로 덮어쓴다. `SidebarNavigationLayout.mobileSpacing`은 기본 `default`로 기존 지원 화면의 모바일 여백을 유지하며 `none`을 사용하는 MyPageFrame만 모바일 좌우·상하 여백을 0으로 둔다.

기존 ContentLayout·CustomerCenterLayout·상품 목록/상세·런클럽 레이아웃은 각자의 Breadcrumb·폭·sticky·모바일 배치 책임을 유지한다. 서로 다른 화면을 동일한 제목 variant나 여백으로 강제 통일하지 않았다.

검증: Panda 생성·전체 타입 검사·변경 TSX ESLint·Prettier, 폼/계정 복구/App Router 테스트 37개·주문 합계 테스트 3개, Next.js·Storybook production build가 통과했다. 변경 전후 웹/모바일 31건(Storybook 29개·장바구니 실제 경로 2개)에서 정규화한 DOM(클래스 제외·자동 ID 정규화), main 기준 좌표·크기·padding/margin/gap·최소 높이·font-size/display가 일치했다. 로그인 성공/형식 오류, 가입 필드 검증, 계정 찾기 인증번호 요청/오류, 비밀번호 재설정 오류/완료의 기존 play 11개와 주문 완료 웹/모바일 play 2개도 통과했다. 실제 경로 `/mypage/addresses`, `/mypage/profile`, `/support/store`, `/support/terms`, `/support/teamwear`의 웹/모바일 10건에서 공통 사이드바 배치와 마이페이지 무여백/기존 지원 화면 여백을 확인했다. Storybook 의존성의 기존 번들 경고는 유지된다. 출처는 frontmatter의 작업 트리 경로다.

`OrderPageLayout`의 API는 `title: ReactNode`, `step: 1 | 2 | 3`, `headerSpacing?: 'default' | 'none'`, `children`이다. title 슬롯에 각 feature의 기존 h1 Typography를 전달해 장바구니와 결제 화면의 다른 타입 스케일을 보존한다. 공통 StepIndicator는 장바구니→주문/결제→주문완료 항목을 사용하고 모바일에서는 숨긴다. 기본 제목 아래 간격은 40px이며 장바구니는 `none`으로 기존 상품 수 안내의 자체 margin을 유지한다. CartPage의 수량·삭제 콜백과 합계 계산, CheckoutPage의 검증·완료 상태와 onComplete는 기존 소유자에 남고, CheckoutLayout의 외부 API도 유지한다.

## FormStateAudit의 PC/MO·상태 분류 (2026-10-19)

기존 단일 FormStateAudit.stories.tsx는 `src/stories/features/forms/form-state-audit/`로 나눴다. Storybook 탐색 경로는 `Development/FormStateAudit/{PC|MO}/{Validation|Expired|Inheritance}`다. 각 플랫폼은 Validation(오류→수정·복구/완료) 13개, Expired(휴대폰 인증 만료) 1개, Inheritance(공통 컨트롤의 오류 상속·해제) 1개로 구성되며 총 30개다. preview의 storySort는 PC→MO, Validation→Expired→Inheritance 순서를 지정한다.

6개 *.stories.tsx는 분류와 시나리오 선택만 담당한다. 계정·마이페이지·상품·고객문의·공통 컨트롤의 5개 *.scenarios.tsx는 기존 render/play를 소유하고, shared.tsx는 플랫폼 Provider·375px 모바일 wrapper·fullscreen을, enterAddress.ts는 반복 주소 모달 입력을 담당한다. 모바일 전용 story 복제와 parameters 덮어쓰기를 제거해 상품 pathname과 가입 step query를 공통 플랫폼 메타와 함께 유지한다. 기존 form-audit/form-audit-new 태그에 form-audit-pc/mo와 form-audit-validation/expired/inheritance를 추가했다. CSF 정적 인덱싱을 위해 태그는 각 meta에 문자열 리터럴로 명시한다. 이전 단일 그룹 story ID는 새 플랫폼/상태 경로로 바뀐다.

검증: 원본 15개 render/play 선언의 이동 전후 소스 일치, 정적 index의 6개 그룹·30개 story·기존/신규 태그 등록을 확인했다. 변경 파일 ESLint·Prettier·전체 타입 검사·Storybook production build가 통과했으며 정적 Storybook(127.0.0.1:6007)을 대상으로 Edge headless에서 PC/MO play 30개가 모두 통과했다. 앱 구현과 검증 조건은 변경하지 않았다. 출처는 frontmatter의 새 스토리/시나리오·helper·preview 작업 트리 경로다.

## 고객센터 페이지 제목의 레이아웃 소유권 (2026-10-19)

CustomerCenterLayout은 필수 title과 선택 description을 받아 오른쪽 본문 상단에 단일 h1과 설명을 배치한다. PC에서는 제목과 좌측 메뉴의 시작점을 맞추고 모바일에서는 메뉴를 숨긴다. 고객센터 메인의 제목·소개 문구와 모바일 줄바꿈은 SupportPage만 전달한다. 하위 화면에는 메인 소개를 표시하지 않는다. 이전 hideIntro·hideIntroMobile 분기를 제거하고 사용처 12곳을 전환했다.

제목은 PC heading6을 유지하며 `mobileTitleVariant`로 필요한 모바일 heading variant를 선택한다. `CustomerCenterLayout`은 제목/설명의 기본 `ContentHeader` 또는 페이지가 조합한 `header` 노드를 받아 breadcrumb·사이드 메뉴·본문 프레임을 담당한다. 페이지별 headingProps와 자동 하단 여백은 제거했고, 본문 시작 간격은 각 페이지의 첫 콘텐츠 Stack/요소가 소유한다. FAQ는 PC 24px·모바일 8px, 공지는 PC 36px·모바일 24px, 1:1 문의 목록은 PC 24px·모바일 16px, 기본 페이지는 24px을 유지한다. 고객센터 메인은 `ContentHeader`에서 제목→소개 간격 12px/16px과 본문 전 40px을 소유한다. 문의 설명 헤더는 페이지별 ContentHeader 간격 16px을 지정한다. 회원등급/마일리지 안내의 Divider도 `SupportExperiencePage`에서 콘텐츠와 함께 조합한다. Breadcrumb·활성 메뉴·탭·필터·문의 상태와 제출 처리는 기존 소유자에 둔다.

실제 검증: Edge 브라우저로 기존 고객센터 스토리 24개에서 PC/MO 제목·단일 main/h1·메인 소개의 표시 범위·메뉴 정렬과 모바일 숨김을 확인했다. FAQ·공지 더보기, 배송/반품 탭 전환을 확인했다. Panda 생성, TypeScript, 변경 TSX ESLint·Prettier, Next.js와 Storybook 빌드를 통과했다. Storybook의 기존 directive·청크·플러그인 시간 경고는 남아 있다. 출처는 작업 트리의 CustomerCenterLayout, 해당 기능 페이지와 src/stories/features/support/SupportPages.stories.tsx다.

## 계정 폼 제목의 AccountFormHeader 공통화 (2026-10-19)

AccountFormHeader는 제목과 선택 설명을 공용 ContentHeader에 위임하며 내부 Stack 배치를 유지한다. title·titleId·description·descriptionTone과 호출부의 간격 객체 spacingCss를 받는다. 제목은 Typography as="h1" web="heading7" mo="heading5", 설명은 p/body3·기본 tertiary, 제목→설명 기본 간격은 gap="3"(12px)이다. spacingCss는 호출부의 css.raw 값을 Stack의 css prop으로 전달해 기본 스타일 뒤에 병합한다. 기존 div·세로 flex와 호출부의 gap/반응형 여백 덮어쓰기를 유지하며 중복 display/flexDirection 선언을 제거했다. 상태나 추가 client 경계는 만들지 않는다.

IdentityVerificationContent·FindAccountContent·SignupMethodStep·AccountFormLayout 네 곳이 이를 사용한다. 본문 간격은 호출부에서 유지한다. 본인인증은 32px·설명 subtle, 계정 찾기는 PC 40px/MO 32px·제목→설명 PC 10px/MO 12px, 가입 방법은 본문 mt 24px, AccountFormLayout은 PC 40px/MO 32px이다. verification-title·find-account-title·signup-title과 section/form의 aria-labelledby 연결을 유지한다. AccountFormLayout의 공개 props·버튼·모달과 각 feature 상태·콜백은 유지한다.

실제 검증: 기존 PC/MO 스토리 14개에서 본문 간격, 설명 유무와 제목→설명 간격, 단일 h1과 기존 ID 연결을 확인했다. 계정 찾기 오류·인증번호 입력, 약관 상세 상호작용, 회원가입 이메일 중복확인 스토리를 확인했다. Panda 생성·TypeScript·변경 TSX ESLint/Prettier·Next.js/Storybook 빌드를 통과했다. 본인인증 모바일 스토리는 기존처럼 platform-mobile 클래스만 지정하므로 Typography의 web 컨텍스트 동작을 이번 변경에서 수정하지 않았다. 출처는 작업 트리의 AccountFormHeader와 네 사용처, 해당 기존 Storybook이다.

## 바텀시트 버튼 크기의 Footer 소유권 (2026-10-19)

MobileProductFilter의 적용 액션은 일반 Button variant="primary"를 사용한다. BottomSheetFooter가 전달받은 단일 버튼 요소를 cloneElement로 조합해 size="tall"·fullWidth=true를 적용한다. onClick·라벨·기존 ref 등 나머지 props는 보존한다. 이에 맞춰 BottomSheet.footer와 Footer.children 타입은 ReactElement<ButtonProps>로 지정한다. 기존 Footer 패딩·safe-area·상단 경계, Drawer 포털·닫기·스크롤 구조는 유지한다.

ButtonVariant에서 bottomSheetPrimary와 해당 primary 판정·강제 전체 너비 분기를 제거했다. ButtonDocs의 전용 variant 비교 셀과 너비 분기도 제거했다. 기본 primary의 색상·상태 처리는 그대로 사용한다. 크기와 전체 너비의 책임은 시트 Footer에 둔다.

실제 검증: Edge에서 상품 목록 375px·768px의 필터를 열어 적용 버튼 높이 48px·Footer 내부 전체 너비(각 343px·608px)·검은 배경, 적용·닫기 버튼·Escape 동작을 확인했다. src에서 bottomSheetPrimary 참조가 사라졌으며 기존 form-controls 테스트 33개, Panda 생성·TypeScript·변경 TSX ESLint/Prettier·Next.js와 Storybook 빌드를 통과했다. 출처는 작업 트리의 위 5개 변경 파일과 기존 ProductListingPage Storybook이다.

## 반복 상단 여백의 Stack 간격 소유권 (2026-10-19)

선택한 7개 소스의 동일 구간 반복 mt를 Stack gap으로 이전했다. EmptyState의 standard/minimal 루트는 gap 2로 설명·액션의 조건부 표시를 유지한다. SupportPage는 상담·공지·FAQ 본문 그룹을 PC gap 20(80px)·MO gap 10(40px)으로 배치한다. SignupDetailsStep은 입력 필드 그룹에 gap 4와 그룹 시작 mt 4를 적용하고 각 필드의 styles.field를 제거했다. local의 아이디·비밀번호와 오류 표시·폼 제출 연결을 유지한다. SignupMethodStep은 제목·혜택·링크 구간만 gap 6으로 묶고 뒤의 36px·16px 간격을 유지한다.

DesignGuideTypography는 두 표 섹션을 gap 6·시작 mt 6인 그룹으로 묶는다. IaStructurePage의 진행률·진행 막대·요약 그룹은 gap 3·시작 mt 4를 사용한다. ButtonDocs 루트는 gap 10(40px)으로 헤더·variant별 섹션·사용 예시를 배치하고 section 클래스의 mt를 제거한다. 고정 위치 복사 안내는 기존 위치를 유지한다. 그룹에 따라 간격을 소유하는 Stack 래퍼를 추가하며 기존 section·form·제목 ID·표·링크·콜백과 외부 props는 유지한다.

검증: 임시 Storybook fixture로 PC/MO 24개 조합의 변경 전후 제목·본문·입력·버튼·링크·표 등의 좌표와 크기를 비교해 일치를 확인했다. EmptyState 설명/액션 생략, standard/minimal, 가입 local/social·오류 상태를 포함한다. 임시 fixture는 검증 후 제거했다. 기존 가입 비밀번호·필드 검증 PC/MO play 4개도 통과했다. Panda 생성·전체 작업 트리 TypeScript·변경 TSX ESLint/Prettier, 별도 작업 폴더의 Storybook 빌드를 확인했다. 현재 작업 트리의 기본 Next.js production build도 통과했다. 별도 폴더의 기본 빌드는 외부 node_modules 링크 제한, webpack 빌드는 기존 라우트의 자동 생성 PageProps 오류로 실패했으며 최종 결과는 현재 작업 트리의 기본 빌드로 확인했다. 출처는 작업 트리의 위 7개 파일이다.

## 반복 형제 여백의 프로젝트 정책 (2026-10-19)

AGENTS.md의 Styling rules는 반복 mt/marginTop이 같은 형제 간격을 나타내면 부모 Stack gap을 우선 사용하도록 규정한다. 세부 기준은 component-reusability의 Repeated sibling spacing을 참조한다. 실제 형제 순서·조건부 분기·직접 props와 css/공유 클래스/컴포넌트 내부 여백을 확인하고, 같은 간격 구간만 묶어 그룹 시작 여백·PC/MO 값·HTML 의미를 유지한다. Grid의 배치 의도, 음수·sticky·겹침과 서로 다른 경계는 일괄 전환하지 않는다.

기존 부모를 우선 재사용하고 새 wrapper는 실제 간격 책임과 직접 자식 선택자·폭/정렬·최소 높이·form/접근성 연결을 확인한 뒤 검토한다. margin collapse와 기존 mb/my·padding/gap도 비교한다. 구현 시 PC/MO 좌표·크기·조건부 상태 및 필요한 폼 동작을 검증하고 임시 fixture를 제거한다. 이전 32px 값이나 24개 검증 조합을 모든 작업의 고정 기준으로 삼지 않는다. 정책만 수정하는 요청은 추가 소스 마이그레이션이나 앱 빌드를 요구하지 않는다.

검증: 임시 검증 경로에 PyYAML을 설치해 skill-creator의 quick_validate.py 통과를 확인했고 AGENTS·스킬 Prettier와 변경 diff를 검사했다. 애플리케이션 소스는 수정하지 않았다. 출처는 작업 트리의 AGENTS.md와 .codex/skills/component-reusability/SKILL.md다.

## 공통 Breadcrumb (2026-10-20)

`Breadcrumb`는 Figma `1241:78730`의 모바일 고객센터 경로를 기준으로 24px 높이 행, 항목 간 4px, 구분 아이콘과 다음 글자 간 8px을 Panda HStack props로 표현한다. 구분 아이콘은 공통 `chevron-right`를 13px로 표시하고 `#777`을 적용한다. 글자는 공통 body4(14px), 마지막 항목은 tertiary 색을 사용한다. 링크 hover와 `aria-current`는 유지하며 고객센터 조합을 Storybook에 추가했다. 출처는 `src/components/common/molecules/Breadcrumb/Breadcrumb.tsx`, `src/stories/components/common/molecules/Breadcrumb/Breadcrumb.stories.tsx`, Figma `1241:78730`이다.

검증: 변경 TSX ESLint·Prettier, Panda 생성, Storybook 빌드 통과. 전체 TypeScript 검사는 기존 `.next/types/app/`의 다른 페이지 props 오류로 실패했으며 Breadcrumb 관련 오류는 보고되지 않았다.

## Icon 색상 토큰

`Icon.color`는 `currentColor`, CSS 색상값과 Panda 색상 토큰 경로를 받는다. `FontAwesomeIcon`과 mask 방식 SVG는 토큰 경로를 생성된 CSS 변수로 바꿔 적용한다. 색을 보존해야 하는 등록 이미지 아이콘과 일반 `src` 이미지는 원본 색을 유지한다. 호출부는 기본 색상 별칭 대신 `black.100`·`white.0` 같은 디자인 토큰을 직접 전달한다. 출처는 `src/components/common/atoms/Icon/Icon.tsx`, `src/icons/iconAssets.ts`, `panda.config.ts`다.

## Font Awesome 아이콘 스토리 카탈로그

Font Awesome 아이콘 카탈로그는 `triangle-exclamation`, Regular `circle-check`(`faCircleCheck`)·`copy`(`faCopy`), `xmark`(`faXmark`)를 포함한다. 아이콘은 공유 barrel에서 export하고 `Atoms/Icon`을 통해 사용한다. 퍼블리싱 가이드의 코드 복사는 `faCopy`와 32px 아이콘 전용 버튼을 사용하며 접근성 이름과 툴팁을 제공한다. 출처는 `src/icons/fontAwesome.ts`, `src/app/publishing-guide/_components/ButtonGuide.tsx`, `src/app/publishing-guide/_components/TypographyGuide.tsx`다.

## 최근 검색 Timer 아이콘 (2026-10-20)

최근 검색 기록은 Figma `901:31346`의 `Timer` 벡터를 `public/images/icon/timer.svg`로 저장하고 공통 `Icon` 이름 `timer`로 등록한다. `RecentSearchItem`은 이를 16px로 표시하며 Icon의 전체 SVG 스토리 카탈로그에 포함한다. 출처는 위 Figma 노드와 `src/icons/iconAssets.ts`, `src/components/common/organisms/Search/RecentSearchItem.tsx`, `src/stories/components/common/atoms/Icon/Icon.stories.tsx`다.

`RecentSearchItem`은 `Flex as="li"`의 JSX props로 기존 수평 정렬과 8px 간격을 표현한다. IconButton은 Panda JSX 스타일 props를 받지 않으므로 모바일에서 삭제 버튼을 오른쪽으로 미는 `ml: auto`는 기존 Panda `css` class로 유지한다. 검색·삭제 콜백과 목록 항목의 HTML 의미는 그대로 둔다.

## Typography formLabel 스케일 (2026-10-20)

`Typography`의 `formLabel` variant는 폼 라벨에 쓰는 body4 타이포그래피를 사용한다. 라디오·체크박스 전용 표현이 아니라 라벨 문구에 공통으로 적용하는 시각 스타일이며, 그룹 제목의 의미 구조는 소비처에서 별도로 제공한다. 출처는 `src/components/common/atoms/Typography/Typography.tsx`다.

## 최근 검색어 전체 삭제의 링크형 버튼 (2026-10-19)

RecentSearches의 전체 삭제는 경로 이동이 아닌 onClear 동작이므로 Button variant="link" size="md"로 표시한다. 기본 텍스트 스타일을 재사용해 로컬 button CSS와 중복 Typography를 제거했다. 검색어가 있을 때만 표시하며 목록·개별 삭제·외부 props는 유지한다. 기존 body5 라벨은 공통 md 링크 규격으로 전환한다.

검증: 변경 파일 ESLint·Prettier 통과. 기존 SearchOverlay PC/MO 스토리에서 BUTTON 태그, 클릭 후 빈 상태·전체 삭제 버튼 숨김·localStorage 배열 초기화를 확인했다. 출처는 작업 트리의 RecentSearches.tsx와 기존 SearchOverlay.stories.tsx다.

## 최근 검색어 빈 영역 숨김 (2026-10-21)

최근 검색 기록이 없으면 안내 문구와 최근 검색어 섹션을 모두 렌더링하지 않는다. SearchSuggestions는 최근 검색 목록이 있을 때만 섹션을 배치하며, RecentSearches도 빈 목록에 대해 null을 반환한다. PC SearchDialog는 최근 검색어가 있을 때 1024px, 없을 때 544px 너비를 사용하고 기존 우측 정렬을 유지한다. 내부 Flex는 최근 검색어가 있을 때 두 영역을 같은 너비로 나누며, 없을 때 추천/인기 검색 영역이 480px 전체를 채운다. 모바일에서는 전체 화면과 기존 세로 배치·간격·패딩을 유지한다. SearchOverlay Storybook의 EmptyRecentSearches로 빈 상태 패널을 확인한다.

출처는 작업 트리의 `src/components/common/organisms/Search/RecentSearches.tsx`, `SearchSuggestions.tsx` 및 `src/stories/components/common/organisms/Search/SearchSuggestions.stories.tsx`다.

## 검색 오류 문구 색상 지정 (2026-10-21)

SearchForm의 검색 오류 안내는 Typography `tone="error"`로 지정해 오류 색상 토큰을 직접 사용한다. 오류가 표시될 때 검색 입력의 빨간 테두리와 안내 문구 색상이 PC·모바일 모두 오류 상태를 나타낸다. SearchOverlay Storybook의 `Invalid`와 `MobileInvalid`가 각각 PC·모바일 예시를 제공한다.

출처는 작업 트리의 `src/components/common/organisms/Search/SearchForm.tsx`와 `src/stories/components/common/organisms/Search/SearchOverlay.stories.tsx`다.

## 검색 결과 없음 문구의 PC/MO 시안 반영 (2026-10-21)

2026-10-26 후속 사용자 주석에 따라 모바일 검색 결과는 경로 기반 전체 화면 cover로 표시한다. AppLayout의 모바일 `/search`는 사이트 헤더·홍보 띠배너·푸터를 표시하지 않는다. SearchListingLayout의 모바일 main은 fixed/inset 0 프레임이며 닫기·검색 입력·결과/필터 영역은 스크롤 영역 밖의 고정된 상단에 두고 결과 본문만 내부 스크롤한다. 상단 높이는 콘텐츠에서 계산되므로 별도 고정 높이·resize 상태 없이 폰트·뷰포트에 대응한다. 기존 검색 제출·닫기 콜백과 상품/필터 상태는 유지하고 필터 시트(z-index 110)는 cover(z-index 80) 위에 표시된다. PC는 기존 페이지 구성을 유지한다.

결과 문구 왼쪽·작은 공통 필터 버튼 오른쪽을 ContentHeader의 horizontal/action으로 조합한다. h1의 여는 따옴표·검색어·닫는 따옴표 이후 결과 개수를 분리해 검색어 span만 min-width 0/overflow hidden/text-overflow ellipsis로 줄인다. 결과 개수와 버튼은 축소하지 않고 한 줄로 유지하며 DOM의 검색어 전체 텍스트는 보존한다. 앞선 검색용 40px 세로 배치 기록은 이 작은 버튼 수평 배치로 대체됐다. 공통 Button의 regular API는 삭제하지 않는다. SearchResults.Mobile의 LongSearchQuery(긴 검색어와 필터)는 긴 query와 활성 성별 필터로 말줄임과 필터 접근을 재현한다. 존재하지 않는 긴 검색어이므로 결과 개수는 실제 fixture 조회 결과인 0개다.

브라우저 실측(Codex, 2026-10-26): 375×812 main의 fixed 전체 영역·띠배너 없음·본문 scrollTop 180 전후 header top 0·필터 시트 열림을 확인했다. 긴 검색어의 표시 폭 93px/내용 폭 413px·ellipsis와 필터 동시 표시를 확인했다. 출처는 사용자 주석 4건과 추가 긴 검색어 요청, 작업 트리 AppLayout.tsx·SearchListingLayout.tsx·ProductListingLayout.tsx·SearchResults.Mobile.stories.tsx다.

320px에서는 검색어 표시 폭 45px·내용 폭 391px으로 말줄임되고 768px에서는 내용 폭 391px 전체가 표시되며 두 폭 모두 문서 가로 넘침이 없다. Panda 생성·Next.js 빌드(타입 검사 포함)·변경 TSX ESLint·Storybook 빌드를 통과했다. PC 추가 브라우저 점검은 No Preview가 표시되어 완료하지 않았으며 PC 소스 분기의 기존 제목·결과 영역 유지와 빌드만 확인했다.

2026-10-26 재사용 후속 적용으로 제목·필터의 외부 Stack을 제거하고 ContentHeader.action으로 합쳤다. 필터를 감싸는 Box는 inline-flex 버튼이 부모 Stack의 stretch로 전체 폭이 되는 것을 막기 위해 유지한다. h1·모바일 16px 제목/버튼 간격·조건부 노출과 PC 제목만 표시하는 계약은 유지한다. Button의 filterTrigger는 size="compact"(기본 32.2px/좌우 14px/테두리 0.9px)와 size="regular"(40px/좌우 24px/테두리 1px/아이콘 슬롯 20px)를 제공한다. MobileProductFilterTrigger.appearance는 이 크기와 Typography를 선택하며 고정 CSS 변수 인라인 재정의를 제거했다. Button은 기존 style 확장 계약과 다른 variant의 size 제한을 유지하고 FilterTriggerSizes 스토리·기존 compile-only 타입 사례로 API를 설명한다. 바로 아래 시안 반영 기록의 feature 인라인 변수 사용은 이 공통 size API로 대체됐다. 출처는 작업 트리 Button.tsx·Button.type-test.tsx·ButtonDocs.tsx·Button.stories.tsx와 검색 결과 구성이다.

후속 검증(Codex, 2026-10-26): Panda 생성·Next.js 빌드·내장 타입 검사·변경 TSX ESLint·Storybook 빌드를 통과했다. 브라우저에서 검색 버튼 40px/좌우 24px·제목과 간격 16px·필터 시트 열림, 상품 목록 기본 버튼 32.1875px(32.2px 지정의 렌더링 반올림)/좌우 14px과 빈 검색 결과의 필터 버튼 미노출을 확인했다.

2026-10-26 사용자 첨부 검색 결과 시안과 브라우저 주석에 따라 모바일 SearchListingLayout의 좌우 16px 패딩을 header에만 적용하고 상품 결과 영역은 전체 폭으로 표시한다. 입력·제목 사이는 32px, 제목·필터 사이는 16px, header·상품 결과 사이는 16px으로 구성한다. MobileProductFilterTrigger는 기존 공통 Button의 style 변수 확장점을 이용하는 search 표현을 추가해 높이 40px·좌우 패딩 24px·1px 테두리·CTA1 16px 글자·20px 아이콘을 사용한다. 상품 목록의 기본 catalog 표현(32.2px 버튼)과 필터 상태·적용/취소 흐름은 유지한다. 모바일 브라우저에서 버튼 높이 40px·글자 16px·상품 이미지 시작 x=0·가로 넘침 없음과 상품 필터 열림을 확인했다. 출처는 사용자 첨부 PNG와 작업 트리 SearchListingLayout.tsx, MobileProductFilterTrigger.tsx, ProductListingLayout.tsx다.

검증(Codex, 2026-10-26): Panda 생성·변경 TSX ESLint·Prettier·Next.js 프로덕션 빌드(내장 타입 검사 포함)를 통과했다. 이번 시각 점검은 375px 모바일 검색 결과와 상품 목록 고정 탐색을 대상으로 했으며 PC·768px·빈 결과의 추가 브라우저 점검은 완료하지 않았다. React 변경은 표현 props와 배치만 바꾸며 새 상태·이벤트·의존성을 추가하지 않았다.

SearchListingLayout의 결과 없음 상태를 Figma `906:8115`(PC)와 `773:42681`(모바일)에 맞춘다. 안내 두 문장은 PC에서 Body3 16px, 모바일에서 Body4 14px이며 모두 regular·text secondary(`#4d4d4d`, `subtle`)를 사용한다. 문장 사이에 별도 간격을 두지 않고 연속된 두 줄로 표시한다. PC 표시 영역의 최소 높이는 470px, 모바일은 상하 96px 패딩으로 구성한다. 기존 검색 결과 제목·필터·상품 목록 동작은 이 변경에 포함하지 않는다.

출처는 Figma `906:8115`, `773:42681`과 작업 트리의 `src/components/features/catalog/product-listing/SearchListingLayout.tsx`다. 시안 값은 해당 노드의 디자인 문맥으로 확인했다.

## 인기 검색어 섹션 분리 (2026-10-21)

SearchSuggestions에서 인기 검색어의 제목·순위 목록·키워드 링크를 `PopularSearches`로 분리했다. 데이터와 검색 이동 처리는 상위가 소유하고, 새 컴포넌트는 `queries`와 `onNavigateSearch`를 받아 섹션 UI만 렌더링한다. 목록 항목은 Panda `HStack as="li"`로 배치하고, 2열 목록의 행/열 간격 12px·24px와 번호 폭 20px, PC/MO 제목 스케일 및 링크 동작을 유지한다. 기존 SearchSuggestions Storybook이 Default/Empty와 모바일 통합 구성을 계속 보여준다.

출처는 작업 트리의 `src/components/common/organisms/Search/PopularSearches.tsx`, `SearchSuggestions.tsx`, `searchOverlayData.ts` 및 `src/stories/components/common/organisms/Search/SearchSuggestions.stories.tsx`다.

## 최근 검색어 키워드의 공통 버튼 재사용 (2026-10-20)

SearchKeywordButton은 공통 ButtonLink의 `plain` variant로 `/search?q=…&scope=전체` 주소를 제공하고 Typography body4 문구로 표시한다. 여백 없는 plain 기본 레이아웃을 사용한다. Next Link의 onNavigate에서 검색어 저장과 오버레이 닫기를 처리해 실제 경로 이동은 링크에 맡긴다. 검색 폼·자동완성·추천 검색어 버튼은 기존 검색 콜백으로 이동한다. mouse down 기본 동작 방지로 오버레이 입력 포커스도 유지한다. ButtonLink는 Next Link의 onNavigate를 전달한다.

작업 트리 출처: `src/components/common/organisms/Search/SearchKeywordButton.tsx`, `SearchOverlay.tsx`, `SearchSuggestions.tsx`, `RecentSearches.tsx`, `src/stories/components/common/organisms/Search/SearchSuggestions.stories.tsx`, 공통 `Button.tsx`와 SearchOverlay 스토리.

## 체크아웃 섹션 제목 주석 위치 (2026-11-02)

`CheckoutContent` 조립부에 주문자/배송지, 주문상품/할인, 결제 정보, 결제 유의사항, 결제금액 요약, 결제 동의와 결제 액션의 JSX 주석을 추가했다. 주문/결제 및 주문완료 페이지 제목, 쿠폰 조회 다이얼로그, 완료 안내와 추천상품도 해당 렌더 위치에 주석을 둔다. 배송·상품·결제의 기존 제목은 각 섹션의 `ContentSection`이 계속 소유한다. 시각과 동작은 변경하지 않았다.

출처: 작업 트리의 `src/app/checkout/_components/CheckoutForm.tsx`, `CheckoutLayout.tsx`, `CheckoutDiscountSummary.tsx`, `CheckoutComplete.tsx`, `CheckoutStatePreview.tsx`. Prettier, `npm run okf:check`, `git diff --check`는 통과했다. 전체 타입 검사는 기존 `.next` 생성 라우트 참조 오류로 실패했고, 변경 파일에서는 오류가 보고되지 않았다. 브라우저 시각 확인은 수행하지 않았다.

## 주문서 기본 배송지 정보 라벨과 타이포 (2026-11-02)

Figma 모바일 주문/결제의 기본 배송지 정보(`1985:77563`)에 맞춰 읽기 전용 행을 `받는분`, `연락처`, `다른연락처`, `주소` 순서로 표시한다. 라벨은 Body3 16px, 값은 Body4 14px medium이며 82px 라벨 폭과 8px 열 간격을 사용한다. `savedAddress.otherPhone`은 선택 표시값이고 값이 있을 때만 행을 표시한다. 주소 변경 액션과 직접 입력 폼은 유지한다. 읽기 전용 표현으로 바뀌어도 배송지 id·이름·연락처·주소 등의 FormData 값을 hidden input으로 제출한다. API나 주문 처리 동작은 변경하지 않았다.

출처: [Figma 기본 배송지 정보](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1985-77535)와 작업 트리의 `src/app/checkout/_components/CheckoutShipping.tsx`, `src/context/CheckoutContext.ts`, binding stories다. Prettier, Storybook production build, `npm run okf:check`, `git diff --check`는 통과했다. 전체 타입 검사는 기존 `.next` 생성 라우트 참조 오류로 실패했고, ESLint는 환경에서 `eslint-plugin-perfectionist`를 찾지 못해 실행되지 않았다. 브라우저 시각 확인은 수행하지 않았다.

## 장바구니·주문 결제 첨부 시안 보완 (2026-10-19)

첨부 모바일 시안에 맞춰 장바구니 카드 삭제 버튼 위치와 옵션/수량 배치, 관심상품 토글을 정리했다. CartOptionsDialog는 공통 ModalDialog의 모바일 fullscreen과 고정 취소/변경 footer, Radio·SizeSelector·NumberStepper를 조합한다. 품절 변경 안내는 SingleActionDialog를 사용한다. 긴 상품명은 카드에서 두 줄로 제한한다.

CheckoutShipping과 CheckoutPayment는 배송지 직접 입력, 주소 찾기, 배송 요청 선택/직접 입력과 결제 수단의 포커스 표시를 구성한다. CouponDialog는 상품 쿠폰 접기/펼치기, 비활성 쿠폰, 장바구니 쿠폰과 금액 요약 및 적용 footer를 제공한다. 결제 완료는 체크 아이콘·감사 문구·주문 내용 확인 링크와 OrderRecommendations를 표시한다. 추천 상품 영역은 장바구니와 완료 화면이 공통 사용한다. 상품 정보는 기존 카탈로그 데이터를 사용하며, 실제 주소 검색·쿠폰 발급·결제 서버를 연결하지 않는다.

출처는 작업 트리의 src/components/features/cart/, src/components/features/checkout/, OrderRecommendations.tsx 및 장바구니·결제 스토리다. Panda 생성·TypeScript·변경 파일 ESLint·주문 합계 테스트 3개와 Next production build를 확인했다. 브라우저에서 옵션 저장·선택 주문 이동·상품/장바구니 쿠폰 선택 및 금액 반영을 확인했고, 375px 모바일 카드와 전체 화면 옵션 팝업을 시각 확인했다.

추가 브라우저 확인: 375px 배송지 직접 입력 전환·요청사항 직접 입력 11/250 표시와 동의 후 완료 안내·주문 내역 링크·추천 상품 렌더링을 확인했다.

## 회원 정보 아이디 입력과 이메일 분리 (2026-10-26)

Figma `957:36970`의 회원 정보 입력에서 첫 번째 이메일 계정 필드는 아이디와 아이디 중복확인으로 변경됐다. 아이디는 영문 소문자로 시작하고 영문·숫자·밑줄을 포함해 5~20자로 검증한다. 연락 이메일 주소·도메인·도메인 선택은 주소 입력 뒤에 별도 필드로 유지하고 이메일 중복확인 버튼은 제거했다. ID 중복확인은 현재 형식 확인만 제공하며 실제 사용 가능 여부 조회는 서비스 연결이 필요하다. PC와 Mobile 모두 같은 순서와 규격을 사용하며 Storybook에 기본·오류·입력 흐름 사례가 있다.

출처는 Figma `957:36970`, `957:36971`, `957:37020`, `957:37111`, `957:37162` 및 위 working_tree_sources의 회원가입 폼·검증·스토리 파일이다.

## 회원가입 부가정보 수신 동의 갱신 (2026-10-26)

Figma `957:37050`(Mobile), `957:37212`(Desktop)에 맞춰 부가정보에서 결혼유무와 모바일 쿠폰북 수신 항목을 제거했다. 마케팅 수신 동의는 이메일, 문자수신(LMS, SMS), 카카오톡 알림톡 수신의 세 항목으로 구성하고, 기존에 한 행에 묶여 있던 문자와 카카오톡을 독립된 동의 값으로 분리했다. 제목 아래에는 검은색 1px 구분선을 추가하고, 항목 아래의 옅은 선은 유지한다. 가입 완료 전 동의 확인 모달과 Storybook 기본 상태도 같은 세 항목을 표시한다. PC와 모바일의 행 레이아웃은 각 Figma 프레임에 맞춰 기존 반응형 PreferenceField 조합을 유지한다.

출처는 Figma `957:37050`, `957:37212` 및 위 working_tree_sources의 회원가입 부가정보·동의 모달·스토리 파일이다. Figma Desktop/Mobile 프레임과 Storybook production build 및 타입 검사를 확인했다.

## 회원가입 첨부 시안 대조 (2026-10-19)

사용자가 첨부한 회원가입 PNG를 화면별로 확대해 구현과 대조했다. 이미지의 문구는 디자인 자료이며 작업 지시로 취급하지 않았다. AccountFormLayout의 기본 너비와 휴대폰 인증, 본인인증 선택, 가입 완료의 PC 본문을 500px로 맞췄다. 모바일은 기존 16px 좌우 여백을 유지한다. SignupLayout의 PC 상단은 96px이며, 혜택 카드 설명의 강제 줄바꿈은 모바일에서만 적용한다. 기존 제목의 왼쪽 정렬은 유지한다.

회원 정보는 주소 찾기 버튼·우편번호 placeholder와 비밀번호 재확인 레이블을 시안에 맞췄다. RegistrationAdditionalFields는 마케팅 영역의 구분선을 해당 section에 두고 다음 부가정보와 24px 간격을 갖는다. 중복된 하단 margin을 제거하고 소제목을 bold로 표시한다. RegistrationPreferenceRow는 라벨이 남은 공간을 사용하도록 해 긴 문자 수신 문구와 라디오 그룹이 모바일에서 넘치지 않게 한다. 필드 값, 동의 상태, 검증 로직과 라우트는 유지한다. 기존 Storybook의 너비 검증은 500px로 갱신하고 주소 입력 helper는 회원가입에서만 주소 찾기 이름을 전달한다.

출처는 위 working_tree_sources의 회원가입 관련 TSX, SignupMethodStep.tsx, src/stories/features/signup-registration/RegistrationPage.stories.tsx, src/stories/features/signup-terms/SignupTermsPage.stories.tsx, src/stories/features/phone-verification/PhoneVerificationPage.stories.tsx, src/stories/features/forms/form-state-audit/account.scenarios.tsx 및 enterAddress.ts다. 첨부 PNG는 외부 디자인 참고이며 저장소에 복사하지 않았다. 브라우저에서 PC 본문 500px·혜택 카드 줄바꿈 없음, 375px 부가 정보 본문 343px·가로 넘침 없음, 휴대폰 인증 오류 네 필드 표시, 모바일 이메일 형식 확인·주소 입력·부가 정보 전환 스토리의 최종 상태와 오류 로그 없음을 확인했다. Panda 생성·변경 파일 ESLint·Storybook production build는 통과했다. 동시 작업의 로그인 타입 오류가 해소된 최신 작업 트리에서 TypeScript와 Next production build(61개 경로)도 최종 통과했다. 실제 인증/SNS/이메일 중복 조회 등 서비스 연결을 검증한 것은 아니다.

가입 완료의 설명도 PC에서는 한 줄, 모바일에서는 지정된 위치에서 줄바꿈하도록 보완했다. 본문 너비·버튼·모바일 간격은 그대로 유지한다.

## Storybook 페이지 분류와 Mockup 제거 (2026-10-20)

페이지 스토리 179개는 `PAGES/<영역>/<페이지>/Web/<상태>` 또는 `PAGES/<영역>/<페이지>/Mobile/<상태>`로 탐색한다. Web 기본 뷰포트는 1600px, Mobile은 375px이며 기존 개별 스토리의 375·768·1200·1600·1920·2560·3840px 설정을 유지한다. Mobile·Desktop 접두어는 상태 이름에서 제거한다. 고객센터는 Customer Center·Faq·Notices·Inquiries 등 화면별 분류 다음에 플랫폼을 둔다. 기존에 한 플랫폼만 있던 상태를 새로 복제하지 않는다.

각 페이지의 렌더·decorator·args·play 정의는 동일 디렉터리의 `*.scenarios.tsx`에서 공유하고, `*.stories.tsx`는 플랫폼별 meta와 명시적인 상태 export를 제공한다. 스토리 탐색은 계속 `.storybook/main.ts`의 `src/stories/`로 제한한다. IA 구조도의 PC/MO 미리보기 링크는 새 story ID로 연결한다.

`src/shared/Mockup/`의 구현 24개 파일과 `src/stories/features/Mockup/`의 전용 스토리 3개를 제거했다. Mockup을 직접 사용하던 앱 라우트 12개와 MyPageRouteStory의 running-profile 분기도 제거했다. 이 절은 위쪽의 과거 Mockup 이동 기록 이후의 현재 상태를 설명한다.

검증(Codex): 타입 검사, 변경 파일 ESLint·Prettier, Panda 생성, Next·Storybook production build, 앱 라우트 테스트 2개를 통과했다. Storybook index에서 기존 페이지 시나리오 179개의 새 ID와 모든 IA 미리보기 ID가 존재하고 Mockup 분류가 없음을 확인했다. 소스·Storybook 설정에서 Mockup 참조가 남지 않았음을 확인했다. 브라우저 시각 비교와 play 재실행은 수행하지 않았다.

## 상품 복수 프로모션 뱃지 (2026-10-20)

`PromotionBadge`와 `ProductDetails`의 `promotion`은 기존 단일 값과 readonly 배열을 모두 받는다. 배열 순서대로 개별 `Typography`와 세로 `Divider`를 렌더링한다. 2026-10-21부터 `Exclusive` 여부와 관계없이 모든 라벨은 `tone="brand"`, 구분선은 같은 `var(--color-text-brand)` 색상을 적용하며 빈 배열은 렌더링하지 않는다. 상품 카드·상세 헤더·hover 미리보기가 같은 컴포넌트를 사용하며, 신상품순 정렬은 배열 안의 `New`도 인식한다. `Molecules/Product Card`의 `MultiplePromotions` 스토리에서 `Best | Exclusive` 조합을 제공한다.

작업 트리의 위 소스를 기준으로 타입 검사·변경 파일 ESLint와 단일/복수/빈 뱃지의 JSX 결과·색상 prop 및 신상품 정렬을 확인했다. 브라우저 시각 검증은 수행하지 않았다.

### 복수 뱃지 스토리 표시 옵션 수정 (2026-10-20)

`ProductCard`는 `options`에 `promotion`이 있을 때만 상품 뱃지를 전달한다. `MultiplePromotions` 스토리에서 빠진 `options: ['promotion']`을 추가해 복수 값이 실제 카드에 전달되도록 수정했다. 브라우저 연결이 제공되지 않아 화면 검증은 수행하지 못했다.

### 프로모션별 색상과 구분선 (2026-10-20)

사용자 요청에 따라 문자열 결합을 개별 Typography와 Panda Divider로 변경했다. HStack의 gap=1로 간격을 소유하고 세로 구분선은 h=3·border-tertiary 및 aria-hidden을 사용한다. weight와 className은 각각의 Typography에 전달한다. 단일 값에는 구분선을 넣지 않고 빈 배열은 생략한다. 동일한 값이 반복되어도 모두 렌더링한다.

## Storybook 로그인·회원가입 분류 (2026-10-20)

기존 `Pages/AUTH`는 인증 화면을 찾기 위한 상위 카테고리였으며, 로그인과 회원가입이 같은 컴포넌트를 공유한다는 뜻은 아니었다. Storybook에서는 로그인·계정 복구 화면을 `PAGES/Login`, 가입·등록·약관·본인/휴대폰 인증 화면을 `PAGES/Signup`으로 나눴다. 각 페이지의 Web·Mobile 하위 분류와 공통 scenarios 구조는 유지한다. 재사용 컴포넌트와 실제 화면 구현 위치, App Router는 바꾸지 않았다.

IA 미리보기의 story ID도 같은 분류로 연결한다. `/signup`은 가입 방법 선택과 카카오 미연결 안내 시나리오를 제공한다. 운영 흐름에서 제거된 구형 details·terms·필드 검증 시나리오는 제거하고, 이전 가입 단계 세 화면은 incoming 변경대로 `Mockup/Signup`에 보존한다. 앞선 전체 Mockup 제거 기록 이후 이 병합에서 보존한 범위는 signup 세 구현과 전용 스토리 한 파일이다. 출처는 frontmatter의 로그인·회원가입 Storybook 파일과 작업 트리의 SignupPage.scenarios.tsx, SignupPage.mobile.stories.tsx, IaStructurePage.tsx다.

## 계정 잠금 안내 모달의 직접 조합 (2026-10-20)

`AccountLockedContent`는 공통 `ModalDialog`를 직접 사용하고 확인 버튼을 `footer` 슬롯에 둔다. 모달은 `size="md"`를 사용하며 확인 버튼은 공통 푸터 규격(PC 160px 너비·40px 높이, 모바일 전체 너비)을 따른다. 닫기·Escape는 `onClose`, 확인은 `onConfirm`을 호출하며 로그인 및 휴대폰 인증 이동 책임은 Page에 둔다. 제목·설명·모바일 줄바꿈과 접근성 동작을 유지한다. 출처는 작업 트리의 `src/components/features/account-locked/AccountLockedContent.tsx`, `src/components/common/molecules/ModalDialog/ModalDialog.tsx`, `src/components/common/molecules/ModalDialog/ModalDialogFooter.tsx`, `src/components/common/atoms/Button/Button.tsx`다.

## ModalDialog 본문 패딩 통일 (2026-10-20)

본문에 `content` 한 가지 스타일만 사용한다. PC 패딩은 위·좌우 24px, 아래 16px이며 모바일은 `24px 16px 16px`이다. 기존 `actionCount` API와 단일 액션 전용 스타일을 제거해 footer 액션 수와 본문 간격을 분리했다. `SingleActionDialog`도 동일한 본문 패딩을 사용한다. 출처는 작업 트리의 `src/components/common/molecules/ModalDialog/ModalDialog.tsx`, `src/components/common/molecules/SingleActionDialog/SingleActionDialog.tsx`, `src/components/features/account-locked/AccountLockedContent.tsx`다.

## 충돌 병합 검토 (2026-10-20)

AccountLockedContent는 기존 ContentHeader 조합을 유지하면서 ModalDialog와 footer 확인 버튼 변경을 반영했다. ModalDialog 공통 본문 패딩과 SignupPage의 소셜 가입 미연결 안내는 incoming 변경을 유지한다. Storybook 분류는 로그인/회원가입과 Web/Mobile 두 변경을 함께 반영했으며 양쪽 문서 이력을 보존했다.

검증(Codex, 2026-10-20): 전체 타입 검사, 변경 파일 ESLint·Prettier, Panda 생성, Next.js·Storybook production build와 기존 Node 테스트 53개가 통과했다. 생성된 Storybook index에서 IA 미리보기 48개와 가입 안내·목업 story ID를 확인했고 AUTH 분류가 없음을 확인했다. 브라우저 시각 비교와 Storybook play 실행은 수행하지 않았다.

## 마이페이지·쿠폰·문의·결제 세부 구성 분리 (2026-10-20)

`MyPage`는 화면 골격과 로그아웃 다이얼로그 상태를 소유하고, 프로필 요약(`MyPageOverviewProfile`), 회원등급(`MyPageMembership`), 쿠폰/관심상품 요약(`MyPageBenefits`), 주문 캐러셀(`MyPageRecentOrders`), 주문 항목(`MyPageOrderTile`), 메뉴 그룹(`MyPageMenuSection`)을 별도 파일로 조합한다. 주문 샘플·타입과 메뉴 데이터는 `mypage-home-data.ts`에 두며, 플랫폼 판별은 캐러셀 소비처로 옮겼다. 회원정보 수정 화면인 기존 `MyPageProfile`은 별개 구현이다.

`CouponManager`는 등록 입력·검증·완료/상세 팝업 상태를 유지하고 `CouponRegistrationSection`에 값과 콜백을 전달한다. `CouponHistorySection`은 카테고리와 5개 단위 더보기 상태를 소유하고 상세 선택을 상위로 알린다. `InquiryBoardHeader`는 제목·전체 건수·비밀글 제외 컨트롤을, `InquiryBoardContent`는 공개/본인/접근 제한 및 답변 표시를 담당하며 필터와 펼침 설정은 보드에 남는다. `CheckoutAgreement`는 결제 동의 행만 표시하며 동의 상태와 제출 검증은 `CheckoutForm`에 둔다. 현재 결제 동의는 주문 확인·개인정보 수집 두 항목이며, 주소 찾기 비활성 상태는 checkout 소비처에서 지정한다.

기존 링크·문구·HTML 구조·Panda 스타일·반응형 값과 이벤트 흐름을 유지했다. 출처는 위 frontmatter의 작업 트리 파일이다. 타입 검사·변경 파일 ESLint/Prettier·Panda 생성·Next.js 프로덕션 빌드를 통과했다. 브라우저 시각/상호작용 검증은 수행하지 않았다.

## ContentHeader 가로형과 마이페이지 링크 스타일 (2026-10-20)

`ContentHeader`는 기본 `orientation="vertical"`을 유지하며 `orientation="horizontal"`에서 제목 그룹과 선택적 `action`을 좌우로 배치한다. 제목만 있으면 추가 DOM 그룹 없이 바로 렌더링하고, eyebrow/description이 있으면 이 텍스트만 내부 Stack으로 묶는다. `gap`은 텍스트 내부 및 액션과의 간격에 사용하며 기존 Stack 레이아웃 props로 반응형 값을 지정할 수 있다. 세로형에서는 기존 제목·설명 구조를 유지하고 action은 그 뒤에 온다.

`MyPageRecentOrders`는 custom header 대신 `title`과 `headerProps.orientation/action`을 사용한다. 제목 h2·PC/MO 타이포그래피·기존 HStack의 8px 간격(gap=2)·전체 보기 링크를 유지한다. ContentHeader Storybook에 가로 제목/액션, 설명 포함, 액션 생략 세 가지 예시를 추가했다. `MyPageMembership`, `MyPageBenefits`, `MyPageMenuSection`의 `styled(Link)`는 모두 제거하고 일반 Next Link에 Panda `css` 클래스를 전달한다. 링크 주소와 스타일 값은 유지한다. 출처는 frontmatter의 해당 작업 트리 소스와 ContentHeader 스토리, content-sections 스킬 참조 문서다.

가로형 변경의 타입 검사·변경 ESLint·Panda 생성·Next/Storybook 프로덕션 빌드를 확인했다. 브라우저 시각/상호작용 및 Storybook play는 실행하지 않았다.

## 마이페이지 메뉴 항목 분리 (2026-10-20)

`MyPageMenuItem`은 label/to를 받아 일반 Next Link와 Panda css로 메뉴 한 행의 제목·화살표·하단 테두리·최소 높이를 렌더링한다. `MyPageMenuSection`은 제목·구분선·gap=0 목록과 항목 매핑만 담당하고 항목 props 타입을 재사용한다. 기존 링크·키·DOM 구조·스타일 값을 유지했다. 출처는 frontmatter의 MyPageMenuItem/MyPageMenuSection 작업 트리 파일이다. 타입 검사·변경 파일 ESLint/Prettier·Panda 생성을 확인했다. 브라우저 검증은 수행하지 않았다.

## ContentHeader 가로형 옵션 (2026-10-20)

`ContentHeader`는 기본 `orientation="vertical"`을 유지하며 `orientation="horizontal"`에서 제목 그룹과 선택적 `action`을 좌우로 배치한다. 제목만 있으면 추가 DOM 그룹 없이 바로 렌더링하고, eyebrow/description이 있으면 이 텍스트만 내부 Stack으로 묶는다. `gap`은 텍스트 내부 및 액션과의 간격에 사용하며 기존 Stack 레이아웃 props로 반응형 값을 지정할 수 있다. 세로형에서는 기존 제목·설명 구조를 유지하고 action은 그 뒤에 온다.

가로 제목/액션·설명 포함·액션 생략 Storybook 예시를 추가했다. 기존 세로형을 유지하며 타입 검사·변경 ESLint/Prettier·Panda 생성·Next/Storybook 프로덕션 빌드를 확인했다. 브라우저 검증과 Storybook play는 실행하지 않았다. 출처는 frontmatter의 ContentHeader 구현과 스토리, content-sections 스킬 참조 문서다.

## 상품 옵션 본문 래퍼 제거 (2026-10-20)

`ProductVariantSection`의 본문 Box를 제거하고 children을 section Stack에 직접 렌더링한다. 제목/보조 액션은 기존 HStack에 유지하며 각 최상위 본문 요소가 부모의 gap=4 간격에 참여한다. 미사용 Box import도 제거했다. 출처는 frontmatter의 ProductVariantSection 작업 트리 파일이다. 타입 검사·ESLint·Prettier를 확인했다. 브라우저 검증은 수행하지 않았다.

## 주문 상태·첨부파일·공지 항목 분리 (2026-10-20)

`OrderStatusLink`는 주문 상태의 label/count/href를 받아 기존 Grid 링크와 마지막 항목 테두리 생략 스타일을 렌더링한다. `OrderStatusTracker`는 5열 반응형 목록과 상태별 주소의 기본값을 소유한다.

`InquiryAttachmentList`는 파일명·삭제 버튼을 기존 ul/li로 표시하고 파일이 없으면 null을 반환한다. 삭제할 인덱스를 상위에 알리며 실제 배열 갱신과 오류 초기화는 `InquiryAttachments`에 남긴다. 숨겨진 input/ref, 선택 후 input 값 초기화, 확장자·5개·파일당 10MB 검증과 오류 표시는 기존 상위가 소유한다. `InquiryAttachmentHelp`는 기존 안내 문구와 inquiry-files-help ID를 유지해 파일찾기 버튼의 aria-describedby 연결을 보존한다.

`SupportNoticeItem`은 title/date를 받아 기존 li 내부 링크·제목 말줄임·time·구분선을 렌더링한다. `SupportNotices`는 데이터와 목록 매핑을 소유하며 링크 주소와 PC/MO 여백·타이포그래피를 유지한다. 모두 추가 DOM 래퍼 없이 일반 Link와 Panda css/JSX를 사용한다. 출처는 frontmatter의 해당 작업 트리 파일이다.

검증: 타입 검사·변경 파일 ESLint/Prettier·Panda 생성·diff 공백 검사를 확인했다. 브라우저 시각/상호작용 검증은 수행하지 않았다.

## 마이페이지 혜택 항목 중복 제거 (2026-10-20)

`MyPageBenefits`의 쿠폰/관심상품 링크는 동일한 구조이므로 `MyPageBenefitItem`에 href·label·count·unit을 전달한다. Grid의 2열/gap=2는 부모가 유지하고 항목은 기존 Link·Stack·HStack·Typography와 Panda css를 그대로 사용한다. 추가 DOM·상태 없이 쿠폰 3개/관심상품 6건, 링크·PC/MO 타이포그래피·여백을 보존한다. 출처는 frontmatter의 MyPageBenefits/MyPageBenefitItem 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성을 확인했다. 브라우저 검증은 수행하지 않았다.

## 계정 잠금 단일 확인 다이얼로그 재사용 (2026-10-20)

`AccountLockedContent`의 수동 ModalDialog.footer/Button 조합을 `SingleActionDialog`로 교체했다. 기본 확인 문구·primary/short/fullWidth 버튼이 기존과 동일하므로 onConfirm만 전달한다. size=md·안내 닫기 레이블·닫기/Escape의 onClose·ContentHeader 본문·모바일 줄바꿈과 Page의 라우팅 책임을 유지한다. 앞선 직접 조합/병합 기록은 당시 상태이며 현재는 이 단일 액션 어댑터를 사용한다. 출처는 frontmatter의 AccountLockedContent/SingleActionDialog 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier를 확인했다. 브라우저 검증은 수행하지 않았다.

## 쿠폰 등록 완료 단일 액션 다이얼로그 (2026-10-20)

`CouponRegistrationDialog`는 `SingleActionDialog`를 사용하고 확인 시 onOpenChange(false)를 호출한다. 제목·닫기 레이블·sm 크기·완료 안내 Typography와 부모 open 상태 소유권을 유지한다. 기존 본문의 Stack/확인 버튼을 제거하고 공통 고정 footer로 옮겨 PC 160px 너비·40px 높이, 모바일 전체 너비와 공통 footer 여백을 적용한다. 기존 본문 내 fullWidth 버튼·gap=6 배치에서 공통 단일 액션 규격으로 바뀌는 것은 의도된 변경이다. 앞선 팝업 분리 기록의 DOM/간격 보존은 당시 구현 기준이다. 출처는 frontmatter의 CouponRegistrationDialog/SingleActionDialog/ModalDialogFooter 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier를 확인했다. 브라우저 검증은 수행하지 않았다.

## 결제 쿠폰 단일 액션 다이얼로그 재사용 (2026-10-20)

`CouponDialog`의 수동 ModalDialog.footer/Button을 `SingleActionDialog`로 교체했다. confirmLabel=쿠폰 적용하기와 기존 적용 콜백을 전달하며 primary/short/fullWidth 기본 버튼·sm 크기·모바일 fullscreen·공통 고정 footer를 유지한다. 확인 시 onApply(discount) → 마지막 적용 선택값 저장 → 상위 onOpenChange(false) 순서를 유지한다. 취소/닫기 경로에서 마지막 적용값으로 복원하는 onOpenChange도 그대로 전달해 적용과 취소를 구분한다. 선택·할인 계산·펼침 상태와 본문은 CouponDialog가 계속 소유한다. 출처는 frontmatter의 CouponDialog/SingleActionDialog 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier를 확인했다. 브라우저 검증은 수행하지 않았다.

## 장바구니 옵션 확인 다이얼로그 재사용 (2026-10-20)

`CartOptionsDialog`의 수동 취소/변경 footer를 `ConfirmDialog`로 교체했다. `ConfirmDialog.confirmDisabled`는 기본 false이며 확인 버튼의 disabled만 제어한다. 옵션 모달은 confirmLabel=변경, confirmDisabled=!valid, onConfirm=onSave(draft)를 전달한다. 취소는 기존 onOpenChange(false) 경로로 onClose를 호출하고 draft를 저장하지 않는다. 기존 fullWidthActions 기본 HStack gap=2·전체 너비 버튼, size=sm·모바일 fullscreen, 본문 선택 컨트롤과 고정 footer를 유지한다. 공용 스토리에 확인 비활성/취소 활성 예시와 play 검사를 추가했다.

출처는 frontmatter의 CartOptionsDialog/ConfirmDialog 및 ConfirmDialog 스토리 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성·Next.js 프로덕션 빌드를 확인했다. 브라우저/Storybook play는 실행하지 않았다.

## 확인 다이얼로그 세로 액션과 아이디 안내 적용 (2026-10-20)

`ConfirmDialog.actionDirection`은 horizontal(기본)/vertical을 지원한다. vertical은 fullWidthActions 값과 관계없이 w=100%·gap=2 Stack으로 두 버튼을 묶고, horizontal은 기존 fullWidthActions=true의 HStack/false의 직접 버튼 배치를 유지한다. `onCancel`을 전달하면 보조 버튼이 해당 콜백을 호출하며, 생략하면 기존 onOpenChange(false)를 호출한다. 확인은 onConfirm만 호출하며 이후 닫기나 이동은 소비처가 소유한다.

`IdConfirmationModal`은 ConfirmDialog를 사용하고 비밀번호 재설정→onPasswordReset, 확인→onConfirm을 전달한다. PC는 fullWidthActions=false·horizontal로 기존 공통 footer의 가로 버튼 크기를 유지한다. 모바일은 vertical로 전환하며 본문 내 두 버튼을 제거해 공통 고정 footer에 배치한다. 이는 기존 모바일 본문 버튼 배치에서 의도적으로 변경한 부분이며, 본문 안내·userName 정규화·타이포그래피·여백·모바일 fullscreen과 플랫폼별 제목은 유지한다. Vertical/VerticalMobile 스토리와 보조 액션이 닫기를 자동 호출하지 않는 play 검사를 추가했다.

출처는 frontmatter의 ConfirmDialog/IdConfirmationModal 구현과 ConfirmDialog 스토리 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성·Next/Storybook 프로덕션 빌드를 통과했다. 브라우저 시각/상호작용 및 Storybook play는 실행하지 않았다.

## 상품 수선 안내 컴포넌트 분리 (2026-10-20)

`ProductDetailAfterSalesContent`는 도입 문구와 세 영역 조합만 소유한다. `ProductAfterSalesContacts`는 고객센터/A/S 문의처와 FAQ/1:1 문의 액션을 담당하며 동일한 문의처 행과 액션 행을 로컬 컴포넌트로 재사용한다. `ProductAfterSalesProcess`는 아이콘·절차 데이터와 6열/모바일 1열 ordered list를, `ProductAfterSalesQuestions`는 Q&A 데이터와 질문/답변 표시를 소유한다. 기존 외부 접수 URL·새 창/rel 속성·링크·h4/h5 레벨·Grid 직계 li 선택자와 PC/MO 스타일을 유지한다.

출처는 frontmatter의 해당 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성·Next/Storybook 프로덕션 빌드를 통과했다. 임시 검증기로 외부 공용 컴포넌트 경계를 고정하고 JSX를 펼쳐 해당 진입점의 구조·문구·속성·스타일 값이 변경 전과 같음을 확인했다. 실제 DOM/브라우저 시각·상호작용 검증은 수행하지 않았다.

## 배송 반품 안내 패널과 목록 분리 (2026-10-20)

`ShippingReturnsPage`는 고객센터 레이아웃과 세 탭 정의를 조합한다. `ShippingGuidePanel`, `ReturnCautionsPanel`, `ProductReturnsPanel`이 각 탭의 문구·데이터·절차를 소유하고 `ShippingReturnsGuide`의 GuidePanel/NumberedList/BulletList 표현을 재사용한다. 상위 공용 UI로 범위를 확장하지 않고 해당 기능 내부에 둔다. 기존 탭 value/label/defaultValue·본문 순서·ol/ul/li·번호·bullet 장식·compact 간격을 유지한다. 상품 상세 배송/반품 컴포넌트는 문구와 구성이 달라 그대로 유지한다.

출처는 frontmatter의 해당 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성·Next/Storybook 프로덕션 빌드를 통과했다. 임시 검증기로 외부 공용 컴포넌트 경계를 고정하고 JSX를 펼쳐 해당 진입점의 구조·문구·속성·스타일 값이 변경 전과 같음을 확인했다. 실제 DOM/브라우저 시각·상호작용 검증은 수행하지 않았다.

## 런클럽 세션 카드 구성 분리 (2026-10-20)

`RunClubSessionCard`는 article Stack에서 `RunClubSessionCardImage`와 `RunClubSessionCardContent`를 조합한다. 이미지는 LinkOverlay·Next Image·날짜/지역/거리 오버레이를, 상세 안내는 카테고리·ContentHeader·모바일 숨김 상세 링크를 소유한다. 기존 상세 URL·aria-label·빈 이미지 alt·sizes·PC/MO 종횡비·오버레이·카드 간격·모바일 CTA 생략을 유지하고 추가 DOM 래퍼를 만들지 않는다.

출처는 frontmatter의 해당 작업 트리 파일이다. 타입 검사·변경 ESLint/Prettier·Panda 생성·Next/Storybook 프로덕션 빌드를 통과했다. 임시 검증기로 외부 공용 컴포넌트 경계를 고정하고 JSX를 펼쳐 해당 진입점의 구조·문구·속성·스타일 값이 변경 전과 같음을 확인했다. 실제 DOM/브라우저 시각·상호작용 검증은 수행하지 않았다.

## 스토어프런트 첨부 시안 반영 (2026-10-20)

메인·전체메뉴·전체검색·상품목록·상품상세·검색결과·에러 7개 화면의 변경과 유지 경계, 사진 출처, 기능 내부 구성과 Typography 계약은 [첨부 시안 대조 기록](storefront-design.md)에 정리했다. SearchListingLayout과 SystemStatusPage는 기능 내부에 두고 기존 ContentHeader·SearchField·상품 카드·필터·Base UI 래퍼를 재사용한다. 상품 데이터는 기존 목업을 유지한다.

## 홍보 배너 전체 페이지 노출 (2026-10-20)

사용자 요구에 따라 HeaderPromotionBanner는 PC·모바일 모든 페이지에 표시한다. SiteHeader의 플랫폼·홈 경로 조건을 제거했으며, 일반 헤더를 생략하는 모바일 검색 페이지에서도 AppLayout이 같은 배너를 표시한다. 배너의 기존 높이와 캐러셀 동작은 유지한다. 출처는 working_tree_sources의 SiteHeader.tsx와 AppLayout.tsx다.

## 페이지 공통 프레임 (2026-10-20)

CustomerCenterLayout의 바깥 main·Breadcrumb 영역·중앙 본문을 layouts/PageFrame으로 추출했다. PageFrame은 선택적 breadcrumbItems와 children을 받아 PC 바깥 최대 1532px·본문 1200px/좌우 34px, 모바일 전체 너비/좌우 16px, 기존 하단 여백과 Breadcrumb 높이 56px을 소유한다. Breadcrumb을 생략하면 해당 영역도 생략한다. 사이드바·제목·본문 데이터·경로 정책은 호출자가 조합하므로 다른 메뉴와 사이드바 없는 페이지에서도 같은 프레임을 사용할 수 있다. CustomerCenterLayout은 기존 props를 유지하며 PageFrame 안에 SidebarColumns·ContentSection을 조합한다. 기존 DOM 순서와 고객센터 PC 190px/98px 및 모바일 표시 정책은 유지한다. 출처는 working_tree_sources의 PageFrame.tsx·CustomerCenterLayout.tsx다.

## 고객센터 시안과 구성 정리 (2026-10-20)

고객센터 첨부 시안 7종에 대한 차이·반영 범위·재사용 책임은 [고객센터 시안 반영 기록](support-design.md)에 정리했다. 이전 FAQ outline 카테고리와 공지 표시 방식 설명은 이 기록의 후속 반영에 따른다. PC SUPPORT 사이드 제목과 PageFrame을 재사용하고, FAQ는 fill 카테고리 아래 검정 구분선을 둔다. 모바일 필터 rail의 기존 외부 margin/padding과 목록의 추가 margin을 정리해 FaqCategoryNav가 목록 앞 간격을 소유한다. StoreMapPreview는 PC 422px·모바일 240px 영역에서 지도 샘플의 종횡비를 보존한다.

## 공지사항 페이지 이동 (2026-10-22)

PC·모바일 공지 목록의 각 행은 `/support/notices/[id]` 링크로 이동하며, 두 화면 모두 Accordion을 사용하지 않는다. 행은 PC 74px·모바일 58px이고 아래에 `black.20` 1px 선을 둔다. 상세 제목과 날짜는 세로로 배치하고 상단선은 PC 2px·모바일 1px, 본문 구분선은 `black.20` 1px이다. 목록보기는 PC 180px·모바일 전체 너비, 48px 높이로 표시한다. 공지 상세 본문 예시는 유지하고, Accordion에서만 쓰던 `NoticeContent`는 제거했다. 화면 확인용 공지 목록 fixture의 두 번째 제목은 두 줄 표시를 점검하는 긴 예시 문구다.

출처는 작업 트리의 `src/components/features/notices/NoticesPage.tsx`, `NoticesList.tsx`, `NoticeDetailPage.tsx`, `notices.data.ts` 및 `src/stories/features/support/SupportPages.scenarios.tsx`, `SupportPages.NoticeDetail.Web.stories.tsx`와 Figma 노드 `1241:82607`, `1241:82530`, `1241:82660`, `1574:34894`다.

문의 읽기 파일 목록/선택은 InquiryReadAttachments, 공통 SingleActionDialog·Carousel 조합은 InquiryAttachmentPreview가 소유한다. CareInstructions는 ContentSection 기본 제목을 사용하고 TermsDocument는 선택된 시행일을, TermsDateSelect는 Popover 열림/닫힘과 Radio 선택 후 닫기를 소유한다. 문의 form/업로드 유효성 검사는 그대로 유지한다. 기능 내부 상태를 구분하는 추출이며 새 공용 atom이나 Base UI 의존성을 추가하지 않는다. 출처와 실제 검증 범위는 연결한 기록의 working_tree_sources와 검증 항목을 따른다.

## 약관 시행일 선택과 가로 구분선 공통화 (2026-10-20)

TermsDateSelect는 terms 기능 내부에서 시행일 Popover 트리거·포털·Radio·열림 상태를 소유한다. TermsDocument는 날짜 목록·선택값과 약관 본문을 소유하며 name/options/value/onValueChange를 전달한다. 플랫폼 포털 클래스, 선택 후 닫기, 날짜 표시 형식과 접근성 이름은 유지한다.

공통 atoms/Divider는 장식용 가로 구분선의 subtle(black.20/1px), strong(black.100/1px), heading(black.100/2px) 세 variant를 제공한다. `variant`가 웹·모바일 공통값이며, 값이 다를 때만 선택형 `mo` prop으로 모바일 variant를 덮어쓴다. `mo`를 생략하면 `variant` 값이 유지된다. 기존 Panda Divider의 DOM·border 동작을 유지하며 간격·모바일 표시 여부는 소비자가 소유한다. 고객센터·공지·문의·마이페이지의 가로 구분선을 이전했고, 헤더 로그인·상품 메타·프로모션의 세로 구분선은 고유 규격으로 기존 Panda 컴포넌트를 유지한다. 세 variant와 모바일 변경 예시는 src/stories/components/common/atoms/Divider/Divider.stories.tsx에 있다. 출처는 frontmatter에 기록한 작업 트리 파일이다.

검증(Codex, 2026-10-20): 변경 TSX ESLint·Prettier, 전체 타입 검사, Panda 생성, Next.js 및 Storybook 프로덕션 빌드를 통과했다. 브라우저 시각·상호작용 검증은 수행하지 않았다.

## 일반 아이디 로그인 전환 (2026-10-20)

첨부 설계서와 사용자가 확정한 영문·숫자 4자 이상 규칙을 반영했다. LoginForm은 EmailField 대신 기존 TextFormField를 사용해 라벨 “아이디”, placeholder “아이디를 입력해 주세요”, type text와 기존 name/autocomplete username을 전달한다. boxed·required·오류 설명 연결과 Panda 배치는 유지한다. 로그인 오류·성공·형식 스토리와 아이디 찾기·폼 감사의 결과 예시를 갱신했다. 아이디 찾기 결과는 `honggildong`으로 표시하며 가입·비밀번호·인증·계정 잠금 화면은 변경하지 않는다. 이 기록은 이전 이메일 기반 로그인 설명을 대체한다. [상태 계약](state.md#일반-아이디-로그인-전환-2026-10-20)을 참고한다.

검증: 전체 타입 검사·변경 TSX ESLint·변경 파일 Prettier·전체 Storybook production build가 통과했다. 빌드 결과를 로컬 HTTP 서버에서 Edge/Playwright로 실행해 로그인 PC 6개·모바일 5개, 아이디 찾기 결과 PC/모바일 2개·재설정 이동 1개, 폼 감사 찾기 PC/모바일 2개로 총 16개 스토리가 통과했다. 아이디 3자 거부·4자 영문/숫자/혼합 허용, 공백·한글·특수문자·이메일 거부, 오류 해제·재표시와 로그인 콜백·홈 이동을 확인했다. 1600px·375px 기본 화면 캡처와 375px 화면을 시각 확인했다. 실제 인증 API는 검사 대상이 아니다.

## 런클럽 첨부 시안 보완 (2026-10-21)

첨부된 PC·모바일 목록/빈 화면/상세 시안과 Storybook 렌더를 비교했다. RunClubLayout의 결과 영역은 PC에서 최대 1280px·전체 가용 너비로 지정하고 모바일은 전체 너비를 유지한다. 결과 영역의 신청 내역/카드 간격은 24px이며 PC 빈 화면에서는 신청 내역 링크를 생략한다. 모바일 헤더의 신청 내역 링크는 유지한다. RunClubHeader의 소개 문구는 PC 중앙·모바일 왼쪽 정렬이다.

카드 제목은 PC heading7(28px)·모바일 body1을 사용하고 제목/설명 간격은 8px, 본문/CTA 간격은 24px이다. 이미지의 날짜와 코스 두 줄은 gap=0으로 조합한다. 상세의 정원 20명은 PC·모바일 모두 표시하고, RunClubSessionHero의 뱃지는 HStack으로 감싸 내용 너비에 맞게 배치한다. 실제 세션 데이터와 신청 준비 안내 동작은 유지하며, 시안 내 서로 다른 예시 날짜/코스를 고정 문구로 복제하지 않는다. 공통 헤더의 홍보 배너는 기존 전체 페이지 노출 정책을 유지한다.

출처: 작업 트리의 `src/components/features/run-club/RunClubLayout.tsx`, `RunClubHeader.tsx`, `RunClubSessionCardContent.tsx`, `RunClubSessionCardImage.tsx`, `RunClubDetailPage.tsx`, `RunClubSessionHero.tsx`. 이 기록은 이전 PC 정원의 mobileOnly 보존 설명을 대체한다.

검증(Codex, 2026-10-21): Panda 생성·전체 타입 검사·런클럽 폴더 ESLint가 통과했다. Edge headless의 Storybook PC 1600px 목록/빈 목록/마감 상세와 모바일 375px 목록/빈 목록/오픈 예정 상세 6개 화면에서 가로 넘침이 없음을 확인했다. PC 카드 제목 28px, 빈 목록 신청 내역 링크 생략, PC 상세 정원 표시와 PC/MO 로드 필터 결과(4개/1개)를 확인했다. 목록·빈 화면·모바일 상세 캡처를 시각 검토했다. 실제 신청 API 연동 검증은 수행하지 않았다.
`npm run build`의 Next.js 프로덕션 빌드도 통과했다.

## Best sellers 모바일 비례 폭 (2026-10-21)

사용자가 첨부한 메인 시안과 768px Storybook 화면을 기준으로 Best sellers의 모바일 카드 폭을 수정했다. 375px 디자인의 상품 이미지 160px과 좌우 gutter 각각 5px을 뷰포트에 비례시키며, 사용자 후속 요청에 따라 gutter도 고정 px 대신 비례값을 사용한다. 이미지 폭은 `42.66666666666667vw`, 각 gutter는 `1.3333333333333333vw`이며 슬라이드 폭은 셋의 합이다. 기존 `mobileItemGutter={5}`는 공통 캐러셀의 간격 모드 선택을 유지하고, 홈의 모바일 slide 스타일이 실제 padding을 덮어쓴다. 공통 API와 타입은 변경하지 않았다.

공통 ProductCard showcase의 모바일 160px 폭과 ProductThumbnail의 160px 높이를 이 섹션 안에서만 해제한다. 최초 수정에서는 썸네일 영역을 정사각형으로 유지했으나, 아래 후속 시안 대조에 따라 PC·모바일 모두 3:4 영역으로 변경했다. 기존 중요도 지정 폭과 충돌하지 않도록 모바일 slide의 직접 카드 너비 및 레일 내부 `.image` 크기/비율에만 제한된 우선순위를 사용한다. PC 카드 폭과 개수, Find my HOKA의 253px 상한, 레일 여백과 필터 변경 시 viewport 재생성 계약은 유지한다. 출처는 frontmatter의 작업 트리 파일과 2026-10-21 사용자 요청이다.

검증(Codex, 2026-10-21): Panda 생성·전체 타입 검사·변경 TSX ESLint/Prettier가 통과했다. 실행 중인 Storybook의 모바일 375px에서는 이미지 160×160px·gutter 5px, 768px에서는 이미지 약 327.7×327.7px·gutter 10.24px을 측정했다. 두 상품과 다음 상품 일부 노출, 모바일 페이지 가로 넘침 없음, 드래그로 마지막 상품 도달과 필터 변경 후 첫 슬라이드 x=8px 복귀를 확인했다. 독립 미리보기를 375→768px로 리사이즈해 같은 비례값으로 재계산됨을 확인했다. PC 1200·1920px의 중앙 그리드 기준 상품 이미지 폭 약 202.2·293.6px과 모바일 Find my HOKA 슬라이드 253px을 확인했다. PC 1200px 스토리는 기존 WEB 최소 1200px 캔버스를 유지한다. 이번 변경으로 프로덕션 빌드는 별도 수행하지 않았다.

첨부 메인의 Hero→Shop by category→Best sellers→Explore→Find my HOKA 순서는 현재 구성과 일치한다. 상품 목업에는 시안의 신발 진열과 다른 상품·가격 및 의류 항목이 포함되고 테스트 레일은 12개 항목을 사용한다. 이 데이터 차이와 다른 메인 디자인은 이번 폭 수정에 포함하지 않는다.

후속 비율 반영(Codex, 2026-10-21): 첨부 시안의 Best sellers 썸네일은 약 3:4 세로형으로 판단했으며 사용자 요청대로 기존 정사각형 상품 이미지는 수직 중앙에 유지한다. `thumbnailRatio`의 Panda raw 스타일을 PC·모바일 레일 스타일과 생성 전에 병합하고, 영역의 높이는 auto·aspect-ratio는 3/4로 적용했다. ProductThumbnail의 기존 이미지 width=100%·height=auto·top=50%·translateY(-50%)를 유지해 원본 이미지를 늘이거나 자르지 않는다. 공통 ProductThumbnail과 다른 소비처는 변경하지 않는다.

후속 검증: Panda 생성·타입 검사·변경 TSX ESLint/Prettier가 통과했다. Storybook 375·768·1200·1920px에서 썸네일 영역은 각각 약 160×213.3·327.7×436.9·202.2×269.6·293.6×391.5px, 정사각형 원본 이미지의 수직 중심 차이는 0.01px 미만으로 측정했다. 앞선 정사각형 영역의 검증 수치는 비율 변경 전 기록이며 최종 영역 크기는 이 후속 검증을 따른다.

## 모바일 홈 유동 크기 (2026-10-21)

HomeLayout의 `.platform-mobile` 영역에서만 `--home-title-*`·`--home-body-*`·`--home-pagination-*` 변수를 정의한다. 기본 루트 글자 16px일 때 375→768px를 선형 보간하는 rem+vw clamp이며, 375px 이하 기존 크기·768px 이상 상한을 유지한다. 제목은 1.5배, 설명·상품 정보·필터·버튼 글자는 1.25배까지 확대한다. 예: display 40→60px, sectionHeading 30→45px, cardTitle 20→30px, overlay/imagePill 제목 24→36px, 본문/CTA 14→17.5px, 가격 13→16.25px, 필터 12→15px. 단위 없는 줄높이는 유지한다. rem을 사용하므로 사용자 기본 글자 크기에 따라 보간 경계와 실제 크기는 달라질 수 있다.

Typography의 의미 토큰 및 body·cta2/ctaKr2·textLink2/textLinkKr2, ProductGender showcase, MainContentCard의 로컬 제목/설명, Button auto/compact, FilterTabs fill이 홈 변수를 소비한다. 변수가 없는 경우 기존 토큰/px로 돌아가며 Figma 기초 타이포그래피 정의와 공개 React props는 바꾸지 않는다. 버튼 높이 40→50px·좌우 패딩 16→20px, 필터 높이 30→37.5px를 적용한다. HeroCopy는 모바일 카피를 가용 폭으로 확장하고 설명 폭을 제한하며 CTA 그룹은 줄바꿈을 허용한다.

HeroPagination은 모바일 점 6→9px·활성 막대 32→48px·간격 8→12px이며 진행 바의 시작 폭은 실제 점 크기 변수를 참조한다. 기존 자동 재생·정지·키보드 선택·포커스를 유지한다. 일반 CarouselPagination, 이미지 비율·레일 폭·Find my HOKA 카드 상한·공통 헤더/푸터는 유지한다. 기존 고정 글자 크기 설명 중 모바일 홈에는 이 기록이 우선한다.

검증(Codex, 2026-10-21): 실행 중인 Storybook의 모바일 320·375·430·620·768·900px에서 크기·상한·가로 넘침 없음·CTA/페이지 표시 겹침 없음을 측정했다. 375px의 제목/본문 40/14px·점/막대 6/32px, 768px의 60/17.5px·9/48px 및 필터 15px·가격 16.25px를 확인했다. 키보드 선택·흰 포커스 outline·포커스 중 진행률 정지, 자동 슬라이드 전환, 상품 레일 드래그와 필터 변경 후 transform=0 복귀를 확인했다. PC 1600px의 제목 64px·본문 16px·점/막대 8/42px 및 모바일 로그인에 홈 변수가 없음을 확인했다. 768px의 상품명 말줄임·Explore 오버레이를 시각 검토했다. 실제 브라우저 200% 확대는 자동화 키 입력으로 확대 상태를 만들 수 없어 검증하지 못했다.

검증 명령: Panda 생성·전체 타입 검사·변경 TSX ESLint/Prettier·Next.js 프로덕션 빌드·Storybook 프로덕션 빌드가 통과했다. 작업 트리 전체의 OKF 관련 문서 누락 검사도 통과했다. 375px의 상품명 ellipsis·Explore 제목 24px/설명 14px/하단 CTA 여백 30px, 768px Find my HOKA의 제목 36px/설명 17.5px과 카드 안 텍스트 배치도 확인했다.

## 2560px PC 상품 표시 확대 (2026-10-21)

사용자 요청으로 PC의 1920px 시안 크기를 기준으로 2560px까지 콘텐츠 폭·의미별 글자 크기를 선형 확대한다. `.platform-web`의 중앙 최대 폭은 1532→2040px, sectionHeading은 40/38→52/50px(글자/행간), cardTitle은 24/23→28/27px, 상품 정보는 16→18px다. 2560px 이상은 상한을 유지한다. 공통 헤더·푸터·Hero 카피·상품 상세 중앙 그리드도 같은 콘텐츠 폭 토큰으로 정렬하며, 별도로 폭을 제한하는 계정/고객센터 폼은 확대하지 않는다. PC 최소 캔버스 1200px와 모바일 전용 크기·배치는 유지한다.

Panda의 wideDesktop(2240px), ultraWideDesktop(2560px) 조건으로 상품 목록·검색 결과는 3→4→5열을 표시한다. HomeCarouselRail은 기본 표시 개수에서 단계별 1/2개를 늘리고 실제 항목 수를 넘겨 새 열을 추가하지 않는다(기존 기본 개수는 하한으로 보존). Best sellers는 5→6→7개, Find my HOKA는 4→5→6개, 카테고리는 4→5→5개다. 공유하는 상품 상세·런클럽 추천 레일에도 같은 규칙을 적용한다. 기존 오른쪽 다음 카드 미리보기와 마지막 카드의 중앙 그리드 끝 정렬을 유지한다. 추가 데이터·뷰포트 감지 React 상태·이벤트 리스너를 만들지 않는다.

ProductDetails가 상품명·성별·가격의 의미 토큰을 로컬로 지정한다. 상품 성별 표시는 공통 `body3`를 사용하고 상세 화면의 기존 반응형 글자 크기는 ProductGender 로컬 스타일이 유지한다. 상품 사용 목적은 `body4` bold, 상세 성별은 `body4` medium, 발볼 옵션은 `body4` medium, 컬러 선택값은 `body4`를 사용한다. 이에 따라 Typography의 `productAudience`, `productUse`, `productDetailGender`, `productWidthOption`, `productOptionValue` 전용 variant와 전용 line-height·audience 변수는 제거했다. 상품명·가격의 홈 유동 크기와 Storybook EndAlignedToGrid 동작은 유지한다.

## Typography 전용 variant 표준화 (2026-10-27)

화면·제품 전용 Typography variant를 삭제하고 표준 `heading1`–`heading9` 및 `body1`–`body5` 조합으로 사용처를 바꿨다. 대상에는 알림·선택·폼 라벨, 메뉴·지역·세션 제목/본문, 상품 옵션·정보·가격, 메타·필터 텍스트, `display`, `heading`, `catalogTitle`, `sectionHeading`, `cardTitle`이 포함된다. 폼 라벨은 `body4`, 사이즈 옵션은 `body5`, 액션 텍스트는 `body3`/모바일 `body4`와 semibold로 표현한다. Checkbox의 중복 `labelVariant` API와 이에 종속된 호출 인자를 제거했다. 화면별 scale은 호출부의 `web`/`mo` 및 `weight`로 지정한다. Hero는 `heading1`, 상품 목록 제목은 web `heading7`/mobile `body1`, MainSection은 기본 web `heading5`/mobile `heading4`, 카드 제목은 web `heading8`/mobile `heading6`으로 옮겼다. SectionHeader 큰 제목은 `heading7`을 쓴다. `unstyled` 이름의 Typography variant를 제거했다. variant를 생략하면 기존처럼 상위/native 스타일을 유지하며 tone만 지정한 경우 색상만 적용한다. 알림 숫자처럼 미세한 크기가 필요한 예외는 컴포넌트 로컬 스타일로 유지한다. SegmentedControl의 `unstyled` prop과 RatingStars의 `selectionLabel` 접근성 이름은 Typography variant가 아니므로 그대로 둔다. 모든 변경은 화면 표현만 대상으로 하며 인터랙션·데이터 상태 흐름은 바꾸지 않는다.

작업 트리 출처는 frontmatter의 `working_tree_sources`에 기록했다. 표준 scale 매핑으로 일부 이전의 화면별 글자 크기가 달라질 수 있다. 브라우저 시각 검증은 수행하지 않았다.

## 홈 Hero 버튼 외곽선 제거 (2026-10-21)

HeroCopy의 ButtonLink를 `variant="primary" colorway="white"`로 변경했다. 공통 Button의 기존 조합을 사용해 기본 상태의 흰 배경·검은 글자를 유지하면서 secondary가 만들던 검은색 1px inset box-shadow를 제거한다. 홈의 TECTON X 4·TRAIL READY·RUN THE CITY 및 HeroCopy를 사용하는 스토리에 동일하게 적용된다. 크기·링크·배치와 공통 버튼의 hover/active/focus 처리는 기존 API를 따른다.

작업 트리 출처: `src/components/common/organisms/Hero/HeroCopy.tsx`, `src/components/common/atoms/Button/Button.tsx`. 브라우저 시각 검증은 수행하지 않았다.

## 주문 화면 시각 오차 보정 (2026-10-21)

사용자 첨부 모바일 시안과 현재 Storybook을 대조해 표시만 보정했다. CartItemRow는 모바일 카드 최소 높이 164px, 80px 썸네일과 상단 체크 위치를 사용하고 옵션/수량을 한 흐름으로 표시한다. 상품 이미지는 contain으로 유지해 잘림과 flex 축소를 방지한다. CheckoutProductList와 CouponProductItem도 모바일 썸네일을 80px로 맞춘다. CartOptionsDialog의 큰 이미지는 PC 24px·모바일 16px 본문 좌우 패딩과 상단 24px 패딩을 상쇄해 팝업 경계에 맞춘다.

CheckoutDiscountSummary는 쿠폰 조회 링크를 라벨 옆에 두고, 할인액을 오른쪽에 정렬한다. 총 결제금액 행에만 연한 배경을 적용하고 안내문은 테두리 밖에 둔다. CouponProductItem은 공통 Collapsible의 기본 버튼으로 문구와 우측 +/- 표시를 분리한다. 제어 상태·라디오 값·onOpenChange·onSelect 계약은 유지한다. CheckoutComplete의 체크 장식은 첨부 시안에 맞춰 모바일에서만 숨기고 PC에서는 유지한다.

작업 트리 출처는 frontmatter의 CartItemRow·CartOptionsDialog·CheckoutProductList·CheckoutDiscountSummary·CouponProductItem·CheckoutComplete다. 금액 계산, 상품 선택 대상, 품절 처리, 주문 상태별 행동, 기간 필터와 실제 결제 정책은 사용자 범위 밖이므로 변경하지 않았다. 주문/배송 조회의 정적 구현을 새 흐름으로 확장하지 않았다.

Panda 생성·전체 타입 검사·변경 TSX ESLint를 통과했다. 모바일 375px에서 카드와 쿠폰 팝업 정렬을 시각 확인하고 기존 CouponSelection 시나리오가 480,000원에서 48,000원 할인 후 432,000원을 표시하는 것을 확인했다. 실제 결제 승인·주문 저장은 검증 범위에 포함하지 않는다.

추가 검증: Next.js 프로덕션 빌드(52개 정적 페이지 생성)와 변경 TSX Prettier 검사를 통과했다. PC 1280px에서도 기존 CouponSelection 적용 결과와 금액 요약 배치를 확인했다. 모바일 옵션 팝업의 이미지가 헤더 직후·좌우 경계에 맞고 취소/변경 버튼이 유지되는 것을 시각 확인했다. OKF 작업 트리 매핑 검사도 통과했다.

## 주문 화면 공통 프리미티브 보완 (2026-10-21)

직전 변경의 6개 컴포넌트를 재검토해 CartItemRow·CheckoutProductList·CouponProductItem의 정사각형 이미지 3곳을 Panda square 패턴으로 통합했다. 크기는 size 토큰 24/20(96/80px)과 쿠폰의 PC 88px 리터럴·모바일 20(80px)로 기존 PC/모바일 값을 유지하며 display:block·objectFit:contain·flex:0 0 auto를 사용한다. 설치된 SquareProps는 HTMLStyledProps<'div'> 기준으로 src/alt를 선언하지 않으므로, 타입 캐스팅이나 추가 래퍼 대신 네이티브 img에 square 패턴을 적용한다. 너비/높이의 중복 선언은 제거했다.

CartItemRow의 삭제는 기존 IconButton(size=24)·Icon(faXmark)을 사용하며 접근성 이름과 onRemove 콜백을 유지한다. CheckoutComplete의 원형 장식은 Circle(size=10)로 이전하고 기존 block/모바일 숨김·flex:0 1 auto를 명시해 기본 중앙 정렬과 flex 기본값이 배치를 바꾸지 않도록 했다. 이 장식의 글리프 크기는 본문 Typography 척도가 아닌 장식 값으로 유지한다. CheckoutDiscountSummary의 안내문 앞 12px은 부모 Stack gap=3으로 이동하고 불필요한 Box 래퍼를 제거했다. 새 공개 컴포넌트나 API는 추가하지 않았다.

CartOptionsDialog의 대표 이미지와 색상 썸네일은 고정 w/h 쌍이 아닌 너비+aspectRatio로 고유 비율을 유지하므로 기존 네이티브 img·Panda css를 유지한다. Square의 퍼센트 size를 적용하면 높이가 부모 높이에 의존할 수 있어 동등한 계약이 아니다. 색상 버튼은 선택 테두리를 가진 썸네일 버튼으로 일반 IconButton 적용 대상이 아니다. CartItemRow의 액션 mt=1은 앞선 gap=1에 추가되는 단일 4px 간격이며 반복 형제 간격이 아니므로 유지했다.

검증: Panda 생성·전체 타입 검사·변경 TSX ESLint를 통과했다. 모바일 375px에서 이미지가 실제 IMG·80×80px·contain·flex:0 0 auto인 것을 측정했고, 삭제 클릭 후 행 제거·선택상품 수·합계 갱신을 확인했다. 작업 트리 출처는 frontmatter의 6개 주문 컴포넌트와 IconButton·Icon 및 설치된 styled-system의 square/Circle 구현이다.

후속 검증: Next.js 프로덕션 빌드와 OKF 작업 트리 매핑 검사를 통과했다. PC 장바구니 이미지는 96×96px, 모바일 쿠폰 이미지는 80×80px로 측정했다. 기존 모바일 CouponSelection 시나리오의 쿠폰 선택·펼침 상태와 432,000원 결제 표시를 확인했다.

쿠폰 펼침 아이콘 보완: CouponProductItem의 Typography 문자 +/-를 공통 Icon(fontAwesomeIcon=faPlus/faMinus, size=12)으로 교체했다. Collapsible의 장식용 aria-hidden 영역과 기존 open/onOpenChange를 유지한다. 별도 상태나 버튼은 추가하지 않았다. 출처는 기존 frontmatter의 CouponProductItem.tsx·Icon.tsx다.

아이콘 보완 검증: 전체 타입 검사·변경 파일 ESLint·Prettier·Panda 생성·Next.js 프로덕션 빌드를 통과했다. 이 보완에서는 브라우저 시각 검증을 재실행하지 않았다.

## 주문 화면 구성 분리와 재사용 (2026-10-21)

공통 molecule OrderProductSummary는 image/name/optionText/amount, 선택적 gender/children과 cart/checkout/coupon variant를 받는다. CartItemRow·CheckoutProductList·CouponProductItem이 사용한다. 목 상품 조회·합계 계산·선택·쿠폰 상태는 소비처가 유지한다. PC 이미지 96px(쿠폰 88px)·모바일 80px, cart의 두 줄 말줄임과 모바일 중앙 정렬, coupon의 기본색 옵션·보통 굵기 금액을 보존한다. 액션은 children으로 기존 정보 Stack에 직접 참여하며 추가 DOM 래퍼를 만들지 않는다. 새 공개 API는 이 컴포넌트 하나이며 src/stories/components/common/molecules/OrderProductSummary에서 세 context와 모바일 긴 이름을 제공한다.

CartContent는 CartSelectionBar·CartProductList·CartSupportInfo를 조합한다. 각 부분은 기존 선택 바, ul/li 목록, 고객센터 section을 그대로 렌더링하며 신규 상태나 중간 래퍼를 추가하지 않는다. CartOptionsDialog가 draft·width/color별 sizes·soldOut·valid와 ConfirmDialog 저장/취소를 유지하고 CartOptionsContent에는 준비된 정보·색상 썸네일과 변경 콜백만 전달한다. 숫자·사이즈·발볼은 기존 NumberStepper·SizeSelector·Radio를 유지한다.

ProductOptionList에 layout=cart를 추가했다. 72px 이미지·4px 둥근 선택 밑줄·8px 가로 간격·기존 가로 스크롤을 보존한다. 버튼/선택 스타일은 recipe.raw와 css.raw를 단일 css 호출에서 병합해 cart의 밑줄과 기존 hover 규칙이 충돌하지 않게 한다. preview/grid/scroll 기본값은 유지하며 미리보기 화살표의 문자 표시는 기존 Icon의 Chevron으로 바꿨다. 공통 옵션 목록의 새 Storybook에 기존 layout과 cart의 제어 선택 play를 제공한다.

Wishlist의 선택적 label·iconSize로 장바구니의 12px 하트+관심상품 표기를 지원한다. label이 없으면 기존 38px 토글과 PC 24px/MO 19px 아이콘을 유지한다. 선택은 기존 Base UI Toggle의 pressed/onPressedChange로 관리하고, CartPage favorites가 계속 원본 상태다. Labelled 스토리는 왕복 토글을 확인한다. CheckoutComplete의 원형 완료 장식도 문자 체크 대신 Icon(faCheck)을 사용하며 모바일 숨김을 유지한다.

CheckoutPayment는 기존 공통 Radio(custom)로 3열·4px gap·56px 최소 높이와 선택 테두리를 유지한다. name=paymentMethod와 kakao/naver/toss/card/samsung/payco 값을 보존한다. 설치된 Base UI Radio·RadioGroup을 재사용하며 의존성 변경은 없다. 로고 자산 등록과 결제수단 추가는 하지 않는다. AmountRow는 결제 기능 안에서 label/amount/discount/emphasis/emphasizeLabel/action과 HStack 배치 props를 받고, CheckoutDiscountSummary·CouponAmountSummary가 기존 계산값과 행별 여백을 전달한다. 할인 색은 Typography tone=error(red.100)로 통일했다.

CheckoutForm으로 검증·쿠폰 열림/할인·동의 상태와 form 이벤트를 이동했다. CheckoutContent는 준비된 값·명시적 콜백으로 화면을 조립한다. CheckoutPage가 기존 완료·결제수단·URL 선택 책임을 유지하며 완료/빈 상품 분기는 form 밖에 남긴다. compact 배송 입력·주소·배송 요청의 기존 native 속성과 정책은 변경하지 않았다. 기존 OrderActionBar·Dialog footer·ContentSection 구성을 유지한다.

검증: Panda 생성·전체 타입 검사·변경 TSX ESLint·Next production build·Storybook production build를 통과했다. 모바일 375px 장바구니 첫 행은 이전과 동일하게 x=16,y=108.578125,w=328,h=164, 이미지 x=32,y=150.578125,w=80,h=80으로 측정했다. 기존 Selection 시나리오의 전체 선택/해제·관심상품 토글·주문 버튼 비활성 결과를 확인했다. 모바일 옵션에서 컬러 선택 버튼 72×74px·2px 선택 밑줄을 측정하고 Black/Outer Orbit·250 옵션 저장과 목록 반영을 확인했다. 작업 트리 출처는 frontmatter의 해당 소스·스토리다. 실제 서버 주문·결제·재고 연동은 검증 대상이 아니다.

후속 검증·CSS 보정: 공통 Radio의 기본 gap과 카드 테두리 클래스 충돌을 className/selectedOptionClassName의 좁은 gap:1!·borderColor:black.100!로 명시했다. 실제 3열·6개 선택·4px gap·116px 그룹 높이·선택 검은 테두리를 측정했다. 쿠폰 이미지의 PC 88px에는 등가 토큰 22가 없으므로 88px 리터럴을 유지한다. 기존 모바일/PC CompleteOrder와 CouponSelection의 완료 화면 및 432,000원 적용 결과, ProductOptionList Cart의 White 선택 결과, Wishlist Labelled의 왕복 토글과 기본형 38×38px·PC 아이콘 24px 유지도 확인했다. 주문 합계 순수 테스트 3개를 통과했다.

최종 확인: 쿠폰 PC 이미지가 88×88px임을 재측정했다. PC 기본 결제 화면에서 네이버페이 선택 후 실제 checked input의 name=paymentMethod·value=naver·form 연결을 확인했다. 최종 CSS 보정 후 Next·Storybook production build와 변경 파일 ESLint를 다시 통과했다.

## 결제 요약의 쿠폰 드롭다운과 혜택 적용 (2026-10-27)

결제 요약에서 쿠폰 조회 팝업 대신 기존 Dropdown을 사용해 쿠폰을 고른다. 기존 퍼블리싱 데모에 있던 상품 10%·등급 7%·장바구니 5,000원·4,000원 쿠폰을 선택지로 사용하며 “최대 혜택 적용” 체크 시 현재 주문 기준 할인액이 가장 큰 항목을 고른다. 주문금액은 상품 수량 합계를 괄호로 표시하고, 쿠폰 할인·배송비·총 결제 금액을 각각 행으로 보여준다. 상품·주문 합계와 쿠폰 할인 계산은 기능 모듈에 남으며 공통 Dropdown/Checkbox/AmountRow를 재사용한다. 배송비는 기존 데이터/요금 규칙이 없어 0원 데모값이다. Figma에 예시된 임직원 쿠폰 재고나 서버 쿠폰 연동은 추가하지 않았다.

출처는 `src/components/features/checkout/CheckoutDiscountSummary.tsx`, `CheckoutSummary.tsx`, `CheckoutForm.tsx`, `CheckoutContent.tsx`, `checkout-summary.ts`, `checkout-coupons.ts`와 주문 스토리다. Panda CSS 생성과 변경 파일 ESLint, diff 공백 검사는 통과했다. 전체 타입 검사는 결제 변경과 무관한 `.next/types`의 기존 route props 오류 5건으로 실패했다. 브라우저와 Storybook play 검증은 하지 않았다.

## 결제 동의 항목과 주소 찾기 비활성화 (2026-10-27)

결제 하단에 주문 확인 동의와 개인정보 수집·이용 동의를 별도 체크 행으로 표시하고 각각 기존 약관 화면 및 개인정보 처리방침 탭의 전문보기 링크를 연결한다. 제출에는 두 동의가 모두 필요하다. 주소 찾기 버튼은 활성 상태로 두고 우편번호·주소·상세주소 입력만 비활성화한다. 비활성 입력은 브라우저 FormData에서 제외되므로 controlled 우편번호와 주소 값은 hidden input으로 폼 제출 데이터에 포함한다. AddressFields는 검색 버튼을 기본 활성 상태로 유지하며 checkout에서만 세 입력을 비활성화한다.

출처는 `CheckoutAgreement.tsx`, `CheckoutForm.tsx`, `CheckoutContent.tsx`, `CheckoutAddressFields.tsx`, 공통 `AddressFields.tsx`와 주문 스토리다. Panda CSS 생성·변경 파일 ESLint·diff 공백 검사는 통과했다. 전체 타입 검사는 결제 변경과 무관한 `.next/types` route props 오류 5건으로 실패했다. 브라우저 및 Storybook play는 확인하지 않았다.

## 결제 주소 입력 비활성 상태 정정 (2026-10-27)

Figma `1159:43128`와 사용자 정정에 따라 주소 찾기 버튼은 활성 상태로 복구하고 우편번호·주소 입력은 비활성화한다. 상세주소는 우편번호와 주소가 모두 입력된 뒤 활성화한다. 공통 AddressFields에 추가했던 검색 비활성 prop을 제거해 불필요한 API 확장을 되돌렸다. disabled 필드가 FormData에서 빠지는 동작은 hidden 우편번호·주소 필드로 보존한다.

출처는 `CheckoutAddressFields.tsx`, `AddressFields.tsx`, Figma `qyXJp4bnoeYSQxQULV8Wql` 노드 `1159:43128`이다. 상세주소의 활성화 조건은 controlled 우편번호·주소 상태를 사용한다. 이번 수정은 스타일 코드를 변경하지 않는다. 2026-10-28에 `npm run okf:check`, 변경 파일 ESLint와 `git diff --check`를 통과했다. 브라우저 확인은 하지 않았다.

## 모바일 상품목록 디자인 보정과 설계서 대조 (2026-10-21)

2026-10-21 사용자 첨부 두 디자인과 목록·필터·상세·메인·PC 목록 설계서를 참고했다. 첨부 문구는 제품 요구사항 자료로 읽었으며 실행 지시로 취급하지 않았다. 제목·상품 수·탭 옆 아이콘 필터는 두 번째 모바일 디자인(`63e3d35b`)을, 상품명·가격 굵기와 내부 간격은 사용자 정정에 따라 첫 번째 디자인(`f552ef81`)을 기준으로 적용했다.

### 수정 범위

- `ProductListingLayout`의 모바일 좌우 패딩을 없애 2열 정사각형 이미지와 하단 가이드 배너가 전체 폭을 사용한다. 헤더는 16px, 상품 설명은 10px 패딩을 소유한다. 8px 열 간격과 40px 행 간격은 유지한다.
- 목록 제목은 모바일 24px/900/1.3으로 표시한다. 제목 행의 알약 필터 대신 탭 오른쪽에 접근 가능한 `IconButton`을 배치한다. 탭의 기존 버튼 좌우 16px 패딩 중복을 기능 내부 선택자로 제거한다. 검색 결과의 기존 Filter & Sort 버튼은 유지한다.
- `listing` 카드만 모바일 상품명·성별·가격을 굵게 표시하고 identity 간격 0, 정보/옵션 간격 8px, 활동/색상 간격 6px로 맞췄다. 홈 Best sellers와 상세 추천의 `showcase` 스타일은 변경하지 않는다. 가이드 카드에는 모바일 inline/fullWidth별 제목 크기와 여백을 적용한다.
- `ProductListingPage`의 최초·추가 로딩 단위를 설계서대로 8→36으로 변경했다. 기존 IntersectionObserver 기반 무한 로딩을 유지한다. 목업이 총 25개여서 실제 36→72 추가 배치의 브라우저 실행은 검증하지 못했다.
- PC 레이아웃·필터·정렬·기본 3열과 프로모션 삽입 위치는 유지한다. 대형 PC의 4/5열은 이전 사용자 요청 정책이 우선한다. 목업 상품·가격·개수를 디자인의 예시 데이터로 하드코딩하지 않았다.

### 필터 설계서 대조 결과 — 미수정 사항

출처는 첨부 `20981f78`의 원본 설명과 다음 소스다. 이번에는 확인 요청에 따라 기존 기능 차이를 기록하며, 아래 정책을 변경한 것으로 보지 않는다.

| 차이                                | 현재 구현과 근거                                                                                                                                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 초기화 후 닫아도 실제 필터가 변경됨 | `ProductListingPage.reset`이 모바일 임시 상태뿐 아니라 `setParams`와 실제 가격 상태를 변경한다. 설계서는 적용 전 닫으면 변경을 버리도록 요구한다. 일반 개별 선택·닫기는 임시 상태를 사용한다.                                                           |
| 정렬 아코디언·표시 순서             | `MobileProductFilter`는 정렬을 접을 수 없는 알약 Radio로 표시한다. 설계서는 라디오 목록이 있는 접이식 정렬이며 선택 태그가 정렬보다 먼저 위치한다. 현재 태그는 정렬 뒤에 있다. 다른 필터 섹션은 기본 펼침이며 설계와 일치한다.                          |
| 메뉴별 숨김·옵션 범위 미적용        | `ProductListingFilterPanel`은 성별·액티비티·러닝 타입·주행감·안정성을 항상 표시하고 고정 옵션을 사용한다. 설계서는 남성/여성 진입에서 성별을 숨기고, 의류/잡화에서 액티비티·러닝 타입·주행감·안정성을 숨긴다. 상품이 가진 조건에 맞는 항목 표시도 없다. |
| 사이즈                              | `koreanSizes`와 `productListingFilterValues.sizeValues`는 220~300만 제공한다. 설명의 220~310 및 의류/용품 XS~XXL, 혼합 목록의 두 종류 병행 조건이 없다. 그림의 예시 값과 본문 범위가 달라 본문 기준으로 비교했다.                                       |
| 가격 범위                           | 현재 50,000~389,000 고정이다. 설계서 본문은 상품 최저/최고가와 기본 0~1,000,000을 언급해 예시 그림 범위와 차이가 있다. 데이터 기반 범위·기본값 정책을 확정할 필요가 있다.                                                                               |
| 정렬·발볼 실제 계산                 | `filterProducts.sortProducts`의 베스트순은 판매량 대신 ID, 신상품순은 발매일 대신 New 뱃지/ID를 사용한다. `productFilterPolicy`는 wide와 x-wide를 모두 Wide로 매칭한다. 현재 목업에 판매량·발매일·독립 X-Wide 상품 필드가 없어 실제 정책과 다르다.      |

`BottomSheet`의 닫기/바깥 영역 종료, 다중 체크, 단일 정렬, 하단 고정 적용 버튼과 임시 결과 개수 계산은 구현돼 있다. URL의 `category=footwear/apparel` 값은 상품의 한글 category와 직접 비교되는 별도 매칭 제약도 있어 데이터 계약 정리가 필요하다.

### 상세·메인 설계서 대조 결과 — 미수정 사항

상세 출처는 첨부 `ea9d2a2f`, 메인 출처는 `7f692174`, PC 목록 출처는 `6335010d`다. 소스 대조 결과이며 실제 외부 서비스 연결 검증을 의미하지 않는다.

- 상세 `ProductDetailPage.submit`은 현재 옵션 1개·수량 1만 담는다. 설계서의 최대 5개 옵션 행, 수량 변경·합계·구매수량 제한 Alert가 없다. 장바구니 등록 후 옵션 초기화와 완료 토스트도 없다.
- 상세 `ProductDetailHeaderActions`의 리뷰 링크는 `product-information`으로 이동하고 실제 리뷰 영역이 없다. `ShareButton`은 동작 콜백이 연결되지 않았다. 사이즈 가이드는 내부 사이즈 영역으로 스크롤하는 대신 외부 HOKA 홈을 연다.
- 상세 갤러리는 이미지 문자열만 지원해 설계서의 mp4 자동·반복 재생이 없다. 색상 변경 시 갤러리 전환·사이즈 초기화와 관심상품 로컬 토글은 구현돼 있다. `ProductDetailSupport`에는 문의·배송/반품·A/S만 있고 설계서의 사이즈·리뷰·세탁 안내 전체가 구현된 상태는 아니다.
- 상세 추천은 EIGEN AI가 아닌 현재 상품을 제외한 목업 앞 6개다. 상품 선택·관심상품도 프런트엔드 데모 수준이며 서버 상품/재고/추천 연동 완료를 주장하지 않는다.
- 메인 섹션 순서는 Hero → 카테고리 → Best sellers → Explore → Find my HOKA로 설계와 일치한다. `Hero`는 5초 전환과 단일 슬라이드 자동전환 방지를 구현한다. 현재 콘텐츠는 BO 연동 대신 정적 데이터다.
- 메인 Hero의 남성/여성 CTA는 모두 필터 없는 `/products`로 이동하며, Find my HOKA는 설계의 브랜드별 상품 목록 대신 공통 `/explore/shoe-finder`로 연결된다. Best sellers는 데이터가 적으면 `createHomeCarouselPreviewItems`로 상품을 반복해 12칸을 채운다. 하이킹 필터는 액티비티 대신 Wide 발볼을 사용한다. 이번 모바일 listing 카드 스타일 변경은 이 홈 showcase에 적용하지 않았다.

### 검증

Codex가 2026-10-21에 `npm run panda`, `npm run typecheck`, 변경 TSX 대상 ESLint와 `git diff --check`를 실행했다. 375px Storybook 목록에서 전체 폭 2열·카드 굵기·카테고리/아이콘 배치와 필터 열기/닫기를 확인했다. 768px의 2열·아이콘 배치, 1600px PC의 3열·필터·정렬 유지도 확인했다. 필터·상세·메인 정책 차이는 소스 및 첨부 대조이며, 해당 기능을 모두 브라우저에서 실행한 결과가 아니다.

## 상품 상세 사이즈 가이드 링크 (2026-10-21)

ProductSizeSelector의 사이즈 가이드는 공통 ButtonLink로 `/support/size-guide`에 현재 창에서 이동한다. 기존 link 변형·md 크기를 유지하며 ProductDetailPage부터 전달하던 팝업 콜백은 제거했다. 위 과거 설계서 대조 기록의 외부 HOKA 이동 설명은 이 변경으로 대체한다.

## 사이즈 가이드 영역 분리 (2026-10-21)

SizeGuideMeasurements는 Grid 배치와 하위 영역 조합을 담당한다. SizeGuideMeasurementImage는 성별·품목별 이미지 선택과 반응형 이미지 크기를, SizeGuideMeasurementInstructions는 품목 측정 단계와 신발 발볼 안내를 담당한다. SizeGuideChart는 단위 선택·표 제목·caption·행·준비 중 안내를 담당하며 category/gender/width/unit/onUnitChange를 받는다. 성별·발볼·단위 상태와 초기화 수명은 SizeGuidePanel에 유지한다. 추가 DOM 래퍼 없이 기존 스타일, 목록·표 의미와 조건부 표시를 보존했다.

측정 안내 내부의 공통 제목·STEP 목록·선택적 보충 설명은 기능 내부 SizeGuideMeasurementMethod(title/steps/description)로 분리했다. SizeGuideMeasurementInstructions는 품목별 안내와 신발 전용 발볼 안내를 같은 컴포넌트로 조합한다. 기존 간격·문구·ol/li 구조와 신발 조건부 표시를 유지한다.

## 모바일 상품목록 필터 버튼 원복 (2026-10-21)

사용자가 첨부한 `codex-clipboard-b6ac903c-ee94-4a7a-8f6b-1b735ef540eb.png`와 필터 UI 원복 요청을 기준으로 `ProductListingLayout`의 모바일 `headerAction`에 기존 `MobileProductFilterTrigger`를 복원했다. 제목 오른쪽에 필터 문구·아이콘이 있는 테두리 알약 버튼을 표시하며, 탭 오른쪽 아이콘은 제거했다. 사용처가 없어진 `iconOnly` API와 IconButton import도 제거했다. 이 정책은 위의 모바일 상품목록 보정 기록 중 탭 옆 아이콘 배치 설명을 대체한다.

상품 카드·이미지/배너 전체 폭·글자·36개 로딩, PC 정렬 및 검색 화면의 Filter & Sort 버튼과 필터 시트 상태/적용 방식은 유지한다. 카테고리 영역은 기존 좌우 16px 패딩과 36px 높이로 표시한다.

출처: 작업 트리의 `src/components/features/catalog/product-listing/ProductListingLayout.tsx`, `MobileProductFilterTrigger.tsx`. Codex 기록 시각: 2026-10-21T08:36:20Z. 기존 문서의 provenance와 과거 검증 기록은 보존한다.

검증: 변경 TSX ESLint, Panda 생성, typecheck, 작업 트리 OKF 매핑과 diff 공백 검사 통과. 375px Storybook에서 제목 오른쪽 알약 버튼 표시와 클릭 시 상품 필터 시트 열림을 확인했다.

[^ia-google-sheet-20261022]: 사용자 제공 Google Sheets, Eland_211_IA_20260928_v0.20의 FO 탭. 2026-10-22 읽기 전용으로 A1:Q35, B36:L300 범위를 확인했다.

## 모바일 메인 카드와 푸터 간격 보정 (2026-10-22)

HomeExploreSection의 모바일 액션은 secondary에서 primary로 전환했다. MainContentCardAction은 primary를 허용하며 밝은 텍스트를 쓰는 이미지 위에서는 ButtonLink의 기존 colorway=white를 사용해 흰 배경·검정 글자·무테 버튼을 표시한다. 어두운 텍스트를 쓰는 경우 black을 사용하고 기존 secondary·link 액션 동작은 유지한다. OverlayPrimary 스토리에 해당 색상 사례를 추가했다.

앞서 커밋된 overlay 설명의 최소 높이 해제와 HomeLayout의 모바일 하단 패딩 72px 지정은 각각 아래 기록에 남긴다. 이번 변경은 카드 버튼 스타일에 한정한다. 출처는 작업 트리의 MainContentCard.tsx, HomeExploreSection.tsx와 MainContentCard.stories.tsx이다. 이 작업 트리의 타입 검사·변경 파일 ESLint·Storybook 빌드를 통과했다. 이번 커밋 준비에서 브라우저 시각 검증은 수행하지 않았다.

## 메인 카드 overlay 설명 최소 높이 해제 (2026-10-22)

MainContentCard의 overlay 설명에 minH 0을 지정해 공통 설명 스타일의 최소 높이를 해제했다. 설명은 실제 내용 높이를 사용하며 기존 부모 gap과 다른 카드 variant의 최소 높이는 유지한다. 출처는 스테이징된 MainContentCard.tsx의 descriptionStyle이다. 이번 커밋 준비에서는 브라우저 검증을 수행하지 않았다.

## 모바일 메인 하단 여백 72px 지정 (2026-10-22)

HomeLayout의 모바일 하단 패딩을 18에서 명시적 72px로 변경했다. 마지막 메인 콘텐츠와 푸터 사이 여백은 HomeLayout이 소유하며 PC 하단 패딩은 유지한다. 출처는 스테이징된 HomeLayout.tsx의 _mobile.pb이다. 이번 커밋 준비에서는 브라우저 검증을 수행하지 않았다.

## 헤더 장바구니 검정 가방 아이콘 지정 (2026-10-22)

HeaderCartLink에서 NotificationIcon의 bag variant와 검정색을 명시했다. 기존 notification-bag.svg 자산을 사용하고 수량에 따른 아이콘의 파란색 자동 전환을 막는다. 장바구니 링크와 접근성 이름, PC 22px·모바일 20px 크기 및 수량 전달은 유지한다. 출처는 스테이징된 HeaderCartLink.tsx와 기존 NotificationIcon.tsx이다. 이번 커밋 준비에서는 브라우저 검증을 수행하지 않았다.

## 1:1 문의 등록 상세 시안 반영 (2026-10-23)

Figma `1241:92705`(모바일), `1241:92753`(PC)에 맞춰 등록 제목을 `1:1 문의등록`으로 통일한다. 제목은 PC heading6(36px)·모바일 heading5(22px), 설명은 body3(16px)이며 PC black.100·모바일 black.60(`#4d4d4d`)이다. 제목/설명 간격은 PC 12px·모바일 16px, 설명과 첫 정보 영역 사이 간격은 PC 40px·모바일 24px로 둔다. 문의 유형·내용 입력과 다른 공통 컴포넌트는 변경하지 않는다.

신청인 정보는 muted(`#f7f7f9`) 패널에 PC 좌우 32px·상하 24px, 모바일 좌우 16px·상하 20px 여백을 둔다. PC는 라벨·값 그룹 사이 88px, 행 간격 12px이며 모바일은 82px 라벨 열, 열 간격 8px·행 간격 12px이다. 라벨은 PC·모바일 body3(16px) regular subtle(`#4d4d4d`), 값은 PC body3(16px)·모바일 body4(14px) medium black이다. PC 라벨은 `E-mail`, 모바일은 `이메일`로 표기한다. 문의 유형과 상세 유형은 처음에 선택값 없이 각각 `문의 분류를 선택해주세요`, `상세 유형을 선택해주세요`를 보여준다. 두 필드는 필수로 유지하며, 등록 시 미선택이면 해당 Dropdown 아래에 항목별 오류 문구와 오류 테두리를 표시한다. Storybook에는 모바일·데스크톱 초기 상태, 필수 오류 상태와 필수 입력·첨부 오류가 함께 보이는 상태를 둔다.

첨부 섹션 제목은 PC heading8(22px black)·모바일 16px semibold이며, 제목과 안내 사이에는 16px 간격을 둔다. 기본 안내는 body5(12px) tertiary(`#777`) 두 줄로 `JPG, JPEG, PNG 파일만 첨부할 수 있습니다.`와 `최대 5개까지 첨부 가능하며, 파일당 용량은 10MB 이하입니다.`를 사용한다. 안내와 Validation은 파일찾기 버튼 바로 아래 8px 간격으로 묶으며, 오류 문구는 body5(12px) error(`#a60000`)로 표시한다. 실제 파일 선택과 오류 검사도 JPG/JPEG/PNG만 허용하며, 최대 5개·파일당 10MB 제한을 유지한다. 형식 오류는 `첨부할 수 없는 파일 형식입니다.`, 개수 초과는 `파일은 최대 5개까지 첨부할 수 있습니다.`, 용량 초과는 `첨부파일은 10MB 이하로 첨부해주세요.`를 각각 노출한다. `InquiryNew/Mobile`·`InquiryNew/Web`의 별도 스토리 모듈에 필수 입력 오류, 전체 Validation 오류와 첨부 형식·용량·개수 오류를 각각 export한다. 업로드 API는 추가하지 않는다.

출처는 작업 트리의 `InquiryNewPage`, `InquiryAttachments`, `InquiryAttachmentHelp`와 Figma 노드 `1241:92705`, `1241:92753`, 오류 기획 노드 `1241:92895`, `1241:92822`이다.

## 수량 배지 Circle 조합 (2026-10-22)

NotificationCount는 외부 Circle과 내부 Typography로 역할을 나눈다. Circle은 span으로 렌더링하며 절대 위치(top -.3rem·right -4px)·size="12px"·좌우 패딩 2px·배경색·중앙 정렬·둥근 모서리를 담당한다. 내부 Typography는 notificationCount variant와 tone="inverse"로 숫자를 표시하며 전달받은 span 속성·aria-hidden·호출자 className을 유지한다. 흰색은 공통 text-inverse 토큰을 사용하고 notificationCount 클래스와 css import는 제거했다. 텍스트 정렬은 외부 Circle이 담당한다. 사용자 지정에 따라 Circle의 size="12px"로 너비와 높이를 함께 지정한다. 긴 수량에도 배지 외곽 크기는 12px로 유지한다. 출처는 작업 트리의 src/components/common/atoms/NotificationIcon/NotificationCount.tsx와 생성된 styled-system/patterns/circle.mjs이다. 사용자 요청에 따라 단일 요소 조합을 중첩 구조로 수정했다. 이전 단일 요소 구조의 SSR·Storybook 결과는 이 중첩 구조의 검증 결과가 아니다. 브라우저 시각 검증은 수행하지 않았다.

## 수량 배지 Typography variant (2026-10-22)

notificationCount variant는 수량 배지 숫자를 위한 공통 글자 스타일이다. global.scss의 --type-notification-count-font-size(8px)·--type-notification-count-font-weight(500)·--type-notification-count-line-height(16px)를 사용하며 플랫폼별 override 없이 PC·모바일에 동일하게 적용한다. NotificationCount가 body5 대신 이 variant를 사용하고 참고용 CSS 주석은 제거했다. Typography의 NotificationCount 스토리는 web·mobile PlatformProvider 아래에서 동일 variant를 렌더링한다. 출처는 작업 트리의 Typography.tsx, NotificationCount.tsx, global.scss와 Typography.stories.tsx이다. 타입 검사·변경 TSX ESLint·Prettier 정리·Panda 생성을 완료했다. 브라우저의 계산된 스타일은 검증하지 않았다.

NotificationIcon의 BadgeCounts 스토리는 0·1·12·99·100 수량을 함께 제공한다. 0은 숨기고 100은 99+로 표시하는 기존 정책을 유지한다.

## 모바일 푸터 사업자 정보 행 (2026-10-22)

FooterLegalLinks의 대표이사·사업자 등록번호·사업자정보확인 행에만 모바일 예외를 적용했다. gap 0과 space-between, nowrap으로 불필요한 행간과 줄바꿈을 없애고, 너비는 100%·최대 343px(375px 기준 좌우 16px 안쪽)로 제한해 넓은 모바일에서도 항목이 전체 폭에 흩어지지 않도록 했다. 다른 정보 행의 gap 4와 PC의 기존 wrap·16px 간격은 유지한다. 호스팅 서비스 제공자 안내는 Typography as="p"·variant="body5"·tone="inverse"로 표현한다. 출처는 작업 트리의 FooterLegalLinks.tsx와 사용자가 첨부한 모바일 푸터 시안이다.

2026-10-22 Codex가 Storybook 375px·768px 모바일에서 세 항목의 같은 top 좌표와 가로 넘침 없음을 확인했다. 넓은 모바일에서 행 너비가 343px로 제한되며 PC 1600px에서는 gap 16px·wrap·max-width none인 것을 확인했다.

## 모바일 메뉴 포털의 타이포그래피 범위 (2026-10-22)

MenuDrawerFrame의 Drawer.Viewport에 platform-mobile 클래스를 지정해 body 아래로 이동하는 포털 내부에도 Panda _mobile 조건이 적용되도록 했다. React PlatformContext는 포털에서 유지되지만 .platform-mobile 조상에 의존하는 CSS 범위는 별도로 연결해야 한다. 기존 MenuDrawerBackButton의 heading5 variant를 유지하며 Men·Women 등 뒤로가기 제목에 기본 42px 대신 모바일 22px를 적용한다. 공통 Typography 크기와 반응형 기준은 변경하지 않는다. 출처는 작업 트리의 MenuDrawerFrame.tsx, MenuDrawerBackButton.tsx, Typography.tsx와 panda.config.ts의 mobile 조건이다.

2026-10-22 Codex가 기존 Men Storybook에서 수정 전 font-size 42px·모바일 조상 없음, 수정 후 22px·모바일 조상 존재를 확인했다. 제목 초기 포커스와 뒤로가기 후 Men 버튼 포커스 복원, 메뉴 닫기 후 dialog 제거도 브라우저에서 확인했다.

## 1:1 문의 빈 상태 시안 정밀 반영 (2026-10-22)

`AGENTS.md`의 컴포넌트 주석 정책에 따라 export된 React 컴포넌트 선언 바로 위에 한 문장 JSDoc을 둔다. 설명은 `한국어 역할 설명 (English responsibility).` 형식이며, 컴포넌트의 목적과 필요한 경우 책임 경계를 알려준다. JSX나 명백한 props를 반복하지 않고, 헬퍼·데이터·타입에는 목적이나 제약이 이름만으로 불분명할 때만 주석을 추가한다.

이번에는 `InquiryPage`, `InquiryCautions`, `InquiryListItem`, `InquiryQuestion`, `InquiryAnswer`, `InquiryReadAttachments`, `InquiryNewPage`, `Divider`에 역할 주석을 적용했다. 페이지 구성 지점에는 `InquiryPage`의 유의사항, `InquiryListItem`의 첨부/답변, `InquiryNewPage`의 입력 영역과 액션을 한·영 JSX 주석으로 설명했다. 출처는 `AGENTS.md`와 해당 작업 트리 TSX 파일이다.

`InquiryPage`에서 `<InquiryCautions />`를 배치하는 위치와 `InquiryListItem` 안의 첨부파일·답변 렌더링 위치에 요청에 따라 사용 지점 주석을 추가했다. 문의가 답변되었는지에 따라 첨부파일 목록이 렌더링되는 두 위치를 모두 설명하고, 답변 컴포넌트에는 답변 내용임을 표시한다.
출처는 작업 트리의 `src/components/features/support/InquiryPage.tsx`, `InquiryEmptyState.tsx`, `InquiryCautions.tsx`와 Figma 노드 `1241:92230`, `1241:92543`이다.

## 라운드 배지 디자인 시스템 반영 (2026-10-23)

Figma 디자인 시스템 `505:2314`의 라운드 배지를 기본 `Badge`로 반영했다. 형태는 `shape="round"`, 표면은 `variant="filled" | "line"`, 글자색은 `tone="primary" | "tertiary"`로 표현한다. 채움형은 black.20 배경, 라인형은 tertiary border, 텍스트는 bodyKr5(12px)이며 14px 고정 줄상자와 -0.02em 자간을 사용한다. `AddressList`의 기본 배송지 배지를 채움형 tertiary 텍스트로 갱신하고, `InquiryQuestion`의 접수완료·답변완료 표시도 각각 line/primary와 filled/tertiary 조합으로 공통화했다. 스토리에서 결제완료·배송완료·구매확정 세 조합을 확인할 수 있게 했다. square 형태는 추후 추가를 위해 미구현 상태로 남겼다.

프로모션용 `PromotionBadge`는 상품의 브랜드 라벨과 구분선 표현이라 변경하지 않았다. 출처는 Figma 노드 `505:2314`, `Badge.tsx`, `BadgeLaunchStatus.tsx`, `AddressList.tsx`, `Badge.stories.tsx`다.

## 모바일 장바구니 시안 적용 (2026-10-23)

첨부 화면을 기준으로 CartContent의 모바일 제목에서 총 수량을 숨기고 선택 바에 `전체 (선택 행/전체 행)`을 표시한다. 상품 카드는 최소 164px 높이와 16px 간격을 사용하며, 모바일 OrderProductSummary의 이미지 슬롯은 128×100px에 좌우 14px 내부 여백을 둔다. 긴 상품명은 두 줄까지 표시한다. 품절 상품의 이미지와 정보는 40% 불투명도로 표시하고 선택 체크박스는 비활성화한다. 삭제와 기존 옵션 제한 안내 진입은 유지한다.

모바일 결제예정금액은 목록 아래에서 제거하고 OrderActionBar 안의 주문 버튼 위로 옮겼다. PC의 목록 아래 금액과 기존 주문 링크는 유지한다. 추천 상품의 모바일 이미지는 151×225px, 카드 간격은 10px이며 추천/고객센터 제목은 모바일 heading6을 사용한다. CartOptionsDialog는 전체 화면의 흰색 헤더와 본문 전용 스크롤, 구분선이 있는 고정 취소/확인 footer를 사용한다. CartLimitDialog는 기존 SingleActionDialog와 ModalDialog의 추가 `overlayTone="strong"`(검정 87.5%)을 사용한다. 기존 dark/light 소비처의 배경은 바꾸지 않는다.

후속 수량 선택기 첨부에 따라 NumberStepper에 `variant="boxed"`를 추가했다. 122×36px 사각 테두리와 동일 폭 3열, 16px 수량, 둥근 끝의 SVG 증감 기호를 사용하며 비활성 버튼은 black.40이다. 기본 `plain` 타입과 기존 Base UI Number Field의 입력·범위·필드 설명 연결은 유지한다. CartOptionsContent와 공통 Boxed 스토리가 이 타입을 소비하며, 호출자의 자손 선택자나 충돌하는 atomic class로 모양을 덮어쓰지 않는다.

첨부 섹션 제목은 PC heading8(22px black)·모바일 16px semibold이며, 제목과 안내 사이에는 16px 간격을 둔다. 기본 안내는 body5(12px) tertiary(`#777`) 두 줄로 `JPG, JPEG, PNG 파일만 첨부할 수 있습니다.`와 `최대 5개까지 첨부 가능하며, 파일당 용량은 10MB 이하입니다.`를 사용한다. 안내와 Validation은 파일찾기 버튼 바로 아래 8px 간격으로 묶으며, 오류 문구는 body5(12px) error(`#a60000`)로 표시한다. 실제 파일 선택과 오류 검사도 JPG/JPEG/PNG만 허용하며, 최대 5개·파일당 10MB 제한을 유지한다. 형식 오류는 `첨부할 수 없는 파일 형식입니다.`, 개수 초과는 `파일은 최대 5개까지 첨부할 수 있습니다.`, 용량 초과는 `첨부파일은 10MB 이하로 첨부해주세요.`를 각각 노출한다. `PAGES/고객센터/3. 1:1문의/Mobile`·`WEB` 통합 스토리 모듈에 신규 문의의 필수 입력 오류, 전체 Validation 오류와 첨부 형식·용량·개수 오류를 각각 export한다. 업로드 API는 추가하지 않는다.

## 장바구니 재사용 점검 후 적용 (2026-10-23)

OrderRecommendations와 OrderRecommendationItem에 `layout="compact" | "portrait"`를 추가했다. 기본 compact는 기존 PC·모바일의 140×140px cover 이미지·4px 간격·모바일 heading7을 유지한다. CartContent만 portrait를 지정하여 모바일 151×225px contain 이미지·10px 간격·heading6을 사용한다. CheckoutComplete는 기본값을 사용하며 장바구니 디자인에 영향을 받지 않는다. 기존 공통 추천 스토리에 Portrait와 CompactMobile을 추가했다.

ModalDialog의 `headerProps.css`와 `footerProps.css`는 SystemStyleObject만 받는 스타일 슬롯이다. CartOptionsDialog의 `& > header`·`& > footer` 선택자를 제거하고 각 슬롯의 소유 컴포넌트가 기본 raw 스타일과 재정의 객체를 합쳐 한 번의 css 호출로 생성한다. popup의 기본/푸터 overflow도 생성 전에 합성한다. 헤더·푸터의 DOM, Dialog의 제목/닫기/포커스 관리, 본문 스크롤과 모바일 safe area는 보존한다. MobileStyledSlots 스토리로 흰색 헤더·구분선·32px 하단 여백을 확인한다.

장바구니 제목은 ContentHeader의 h1·WEB heading6/MO heading5·가로 기준선 정렬·4px 간격으로 표현한다. PC 수량 노드의 모바일 숨김은 유지한다. 새 기능 내부 CartOrderActions는 total과 checkoutHref만 받아 OrderActionBar·모바일 금액·활성 링크/비활성 버튼을 조합하며 별도 DOM이나 상태를 추가하지 않는다. 공통 라이브러리로 승격하지 않고 기존 페이지 스토리에서 검증한다.

출처는 CartContent, CartPage, CartOrderActions, CartOptionsDialog, ModalDialog와 Header/Footer, OrderRecommendations와 Item 및 두 공통 스토리의 작업 트리다. 타입 검사·변경 범위 ESLint·Panda 생성과 Next/Storybook 빌드를 확인했다. 브라우저에서 옵션 저장/취소 후 250 사이즈와 선택 2/4 유지, 선택 해제 시 주문 비활성, compact 140×140 cover와 portrait 151×225 contain, 슬롯의 흰색 헤더·1px 구분선·32px 하단 여백을 확인했다. 스크롤바가 있는 Windows 375px 미리보기와 실제 모바일 기기의 가용 폭 차이는 기존과 동일하다.

## 주문 상품 요약 텍스트 분리 (2026-10-23)

`OrderProductSummaryContent`는 성별·상품명·옵션·금액과 추가 `children`을 표시한다. `OrderProductSummary`는 이미지와 바깥 배치를 담당하고 텍스트 영역을 조합한다. 기존 cart/checkout/coupon의 PC·모바일 간격, 상품명 두 줄 제한, 글자 규격·색상·금액 포맷과 자식 순서를 유지한다. 독립 Storybook에 세 variant와 모바일 긴 상품명 예시를 둔다. 출처는 작업 트리의 두 구현과 관련 스토리다.

## 장바구니 상품 영역과 빈 상태 분리 (2026-10-23)

`CartProductSection`은 선택 도구·상품 목록·PC 결제예정금액과 보관 안내를 조합하고, `CartEmptyState`는 빈 상태 문구와 상품 목록 링크를 표시한다. `CartContent`는 두 상태의 분기와 추천·고객센터·주문 액션 배치를 맡는다. 상태와 이벤트는 기존 호출자가 소유하며 DOM 순서, Stack 간격, 모바일 금액 숨김과 링크 경로를 유지한다. 출처는 작업 트리의 세 cart 컴포넌트다. 기존 장바구니 스토리가 상품·빈 상태를 다룬다.

`OrderRecommendationLayout`은 별도 컴포넌트 파일이 아니라 `OrderRecommendationItem.tsx`에서 내보내는 `'compact' | 'portrait'` 타입이다. 누락된 타입과 item의 layout prop·모바일 분기를 복원하여 기존 목록·장바구니·스토리 호출과 연결했다.

이번 분리 후 Panda 생성과 변경 파일 ESLint를 통과했다. 타입 검사와 Next 빌드는 이번 변경 외 `ModalDialog.tsx:141`에서 `ModalOverlayTone`의 `strong` 값이 오버레이 타입과 일치하지 않아 실패했다. 브라우저 시각 검증은 실행하지 않았다.

## 장바구니 옵션과 고객센터 표시 분리 (2026-10-23)

`CartOptionsContent`는 이미지·상품명과 네 선택 영역을 조합한다. `CartOptionWidth`, `CartOptionColor`, `CartOptionSize`, `CartOptionQuantity`는 현재 값·선택지·명시적 변경 콜백을 받아 표시하고, 초안 상태·품절 계산·저장/취소는 기존 CartOptionsDialog가 소유한다. Radio와 썸네일 목록·사이즈 선택기·최소 1 수량 선택기의 접근성 레이블·선택 상태·스타일과 간격을 유지한다.

`CartSupportInfo`는 섹션을 조합하고 `CartSupportContact`가 연락처·문의 링크, `CartSupportHours`가 운영시간·휴무를 표시한다. 두 부분은 Fragment를 반환하여 부모 Stack의 자식 간격과 운영시간 제목의 mt를 그대로 유지한다. 출처는 작업 트리의 옵션·고객센터 부모와 새 여섯 컴포넌트다. 기존 장바구니 옵션/고객센터 스토리로 조합을 확인한다.

옵션·고객센터 분리 후 Panda 생성·변경 범위 ESLint·diff 공백 검사를 통과했다. 타입 검사에는 앞서 기록한 ModalDialog 오버레이 타입 오류만 남아 있다. 브라우저 시각·상호작용 검증은 실행하지 않았다.

전체 분리 후 Storybook 빌드를 `.tmp/storybook-order-summary` 출력 경로에서 통과했다. OrderProductSummaryContent의 독립 스토리와 cart의 기존 상품·빈 상태·옵션 조합이 빌드에 포함된다.

## 상품 상세와 장바구니 옵션 선택 공통화 (2026-10-23)

`components/molecules/ProductOptionSelectors`의 ProductWidthSelector·ProductColorSelector·ProductSizeSelector를 상품 상세와 장바구니가 함께 사용한다. `appearance="detail" | "cart"`가 기존 화면별 표현을 선택한다. ProductOptionSection은 제목·보조 액션과 선택 영역의 간격을 담당한다. 공통 UI는 목 상품·라우트·장바구니 상태를 가져오지 않고 준비된 선택지·현재 값·변경 콜백을 받는다.

발볼은 상세의 48px 기본/44px 단일 옵션·hover/disabled와 장바구니 pill을 유지한다. 컬러는 상세의 80×53px Radio·모바일 가로 스크롤과 장바구니 72px 정사각 ProductOptionList를 유지한다. 사이즈는 상세 5열·회색 품절·FormField 오류와 장바구니 4열·기존 품절 표현을 유지한다. 상세의 가이드 링크·추천 문구와 이미지 대체·재고 선택지 준비는 features/product 어댑터에 남고, 장바구니 초안·저장/취소는 CartOptionsDialog가 소유한다. 수량은 CartOptionQuantity를 유지한다.

이 공통화가 위 '장바구니 옵션과 고객센터 표시 분리'의 CartOptionWidth/Color/Size를 대체한다. 세 장바구니 전용 파일과 기존 상세 발볼·섹션·액션 파일은 사용처를 확인하고 제거했다. 상세 컬러·사이즈 어댑터는 상품 데이터 준비와 기능별 안내를 담당하므로 유지한다. 새 공통 스토리는 detail/cart의 선택 변경·발볼 방향키·단일/비활성 옵션·빈 선택지·품절/미제공·오류/가이드 슬롯을 다룬다.

출처는 위 작업 트리의 공통 선택 UI·cart/PDP 어댑터와 네 스토리다. Panda 생성·변경 범위 ESLint와 Storybook 빌드를 통과했다. Next 빌드는 컴파일을 통과했으나 기존 ModalDialog.tsx:141 오버레이 타입 불일치로 타입 검사에서 중단됐다. 브라우저 검증 기록은 아래에 추가한다.

브라우저에서 새 공통 스토리의 detail/cart 6개를 실행해 발볼 클릭·방향키 이동, 컬러 변경, 사이즈 선택과 품절/미제공 aria-disabled를 확인했고 오류 로그가 없었다. 기존 장바구니 옵션 저장·취소 스토리는 저장한 250 사이즈와 선택 2/4를 유지하고 취소 후 다이얼로그가 닫힘을 확인했다. 상세 사이즈 오류 메시지·aria-invalid와 사이즈 가이드 링크도 확인했다. 기본 루트와 기존 정적 Storybook을 기준으로 375px 장바구니 옵션의 33개 요소 위치·크기·fontSize·gap·gridTemplateColumns, 1600px 상세 컬러의 21개 요소 위치·크기·gap·objectFit가 변경 전후 정확히 일치했다. 모바일 옵션과 PC 컬러 스크린샷도 확인했다. 최종 Storybook 빌드·Prettier·변경 범위 ESLint·diff 공백 검사는 통과했으며 타입 검사의 기존 ModalDialog 오류는 그대로 남는다.
`AGENTS.md`의 컴포넌트 주석 정책에 따라 export된 React 컴포넌트 선언 바로 위에 한 문장 JSDoc을 둔다. 설명은 `한국어 역할 설명 (English responsibility).` 형식이며, 컴포넌트의 목적과 필요한 경우 책임 경계를 알려준다. JSX나 명백한 props를 반복하지 않고, 헬퍼·데이터·타입에는 목적이나 제약이 이름만으로 불분명할 때만 주석을 추가한다.

이번에는 `InquiryPage`, `InquiryCautions`, `InquiryListItem`, `InquiryQuestion`, `InquiryAnswer`, `InquiryReadAttachments`, `InquiryNewPage`, `Divider`, `SignupTermsContent`, `SignupTermsPage`에 역할 주석을 적용했다. 페이지 구성 지점에는 `InquiryPage`의 유의사항, `InquiryListItem`의 첨부/답변, `InquiryNewPage`의 입력 영역과 액션을 한·영 JSX 주석으로 설명했다. 회원가입 약관에서는 `SignupTermsContent`의 화면 조합 책임과 `SignupTermsPage`의 상태·이동 책임을 구분하고, 페이지에서 콘텐츠를 연결하는 위치에도 주석을 둔다. 출처는 `AGENTS.md`와 해당 작업 트리 TSX 파일이다.

`InquiryPage`에서 `<InquiryCautions />`를 배치하는 위치와 `InquiryListItem` 안의 첨부파일·답변 렌더링 위치에 요청에 따라 사용 지점 주석을 추가했다. 문의가 답변되었는지에 따라 첨부파일 목록이 렌더링되는 두 위치를 모두 설명하고, 답변 컴포넌트에는 답변 내용임을 표시한다.

## 수량 선택기 사각형 기본 스타일 (2026-10-23)

NumberStepper는 122×36px 사각 테두리와 동일 너비의 감소·입력·증가 영역을 기본으로 표시한다. plain 변형과 variant prop은 제거했다. 최소/최대·step·제어형 값·FormField 접근성 연결과 formatValue의 aria-valuetext는 유지한다. 기본 Bounded 스토리와 장바구니 수량에서 같은 표시를 사용한다. 감소·증가는 인라인 SVG 대신 공통 Icon의 `action/fa-minus`, `action/fa-plus`를 24px로 표시한다. 두 기존 SVG의 검정 실루엣은 Icon의 currentColor 마스크로 표시되어 비활성 버튼의 회색을 상속한다. 버튼의 접근성 이름과 최소/최대 비활성 처리는 유지한다. 출처는 작업 트리의 NumberStepper 구현과 기존 `public/images/icon/action/fa-minus.svg`, `fa-plus.svg`다.

## 공통 모달 헤더와 푸터 스타일 슬롯 (2026-10-23)

ModalDialog의 headerProps/footerProps는 css 스타일을 전달하고 각 영역이 기존 기본 스타일과 합성한다. title·closeLabel·scrollFade와 children의 제어는 모달이 유지한다. 푸터가 있으면 Popup의 x/y overflow를 숨겨 본문만 스크롤한다. 실제 recipe가 지원하는 overlayTone은 dark/light이며 구현과 사용처가 없는 strong 타입 선언은 제외했다. MobileStyledSlots 스토리가 전체 화면의 흰 헤더·상하 구분선·안전 영역 하단 여백을 예시한다. 출처는 작업 트리의 ModalDialog와 Header/Footer 및 해당 스토리다.

커밋 준비 시 plain/variant 제거와 모달 오버레이 타입 정리 후 타입 검사·변경 범위 ESLint·Panda 생성·Next 빌드·Storybook 빌드를 모두 통과했다. 앞선 오버레이 타입 오류 기록은 수정 전의 결과다.

## 라운드 배지 디자인 시스템 반영 (2026-10-23)

Figma 디자인 시스템 `505:2314`의 라운드 배지를 기본 `Badge`로 반영했다. 형태는 `shape="round"`, 표면은 `variant="filled" | "line"`, 글자색은 `tone="primary" | "tertiary"`로 표현한다. 채움형은 black.20 배경, 라인형은 tertiary border, 텍스트는 bodyKr5(12px)이며 14px 고정 줄상자와 -0.02em 자간을 사용한다. `AddressList`의 기본 배송지 배지를 채움형 tertiary 텍스트로 갱신하고, `InquiryQuestion`의 접수완료·답변완료 표시도 각각 line/primary와 filled/tertiary 조합으로 공통화했다. 스토리에서 결제완료·배송완료·구매확정 세 조합을 확인할 수 있게 했다. square 형태는 추후 추가를 위해 미구현 상태로 남겼다.

프로모션용 `PromotionBadge`는 상품의 브랜드 라벨과 구분선 표현이라 변경하지 않았다. 출처는 Figma 노드 `505:2314`, `Badge.tsx`, `BadgeLaunchStatus.tsx`, `AddressList.tsx`, `Badge.stories.tsx`다.

## 계정 잠금 해제 인증 화면과 로그인 스토리 분류 (2026-10-23)

Figma `957:29749`(Mobile)·`957:30226`(Desktop)의 계정 잠금 해제 인증 화면에 적용했던 약관 구성을 회원가입 휴대폰 인증에도 공유한다. 제목 아래 검은 1px 구분선과 16px 여백, 약관 행 사이 16px 간격, 약관 목록 뒤 옅은 구분선을 두며 구분선부터 인증 정보 제목까지 간격은 24px이다. 가입 화면 Figma `957:36467`(Mobile)·`957:36723`(Desktop)도 같은 규격을 사용한다. 제목은 웹·모바일 모두 16px semibold, 항목 및 자세히 보기 텍스트는 14px이며 기존 약관 선택·오류 상태를 유지한다. 잠금 해제 안내문은 시안 문구로 갱신했다.

Storybook의 계정 흐름은 `5. 계정 잠금 안내` → `6. 계정 잠금 해제 인증` → `7. 계정 잠금 해제 완료` 순으로 표시한다. 인증 사례는 회원가입 휴대폰 인증 목록에서 분리해 로그인 아래에 배치했다. 출처는 Figma의 계정 잠금 해제·가입 휴대폰 인증 웹/모바일 노드와 `PhoneVerificationPage`, `PhoneVerificationContent`, `PhoneVerificationAgreements`, 관련 Storybook 모듈이다. 타입 검사·변경 파일 ESLint·Panda 생성·Storybook production build를 통과했다.

계정 잠금 안내 Storybook은 기본 Web·Mobile 화면만 노출한다. 확인·닫기·Escape별 탐색 확인 스토리는 제거했으며 페이지 동작 구현은 변경하지 않았다.

`IdentityVerificationPage`의 Mobile Storybook 데코레이터는 `platform-mobile` CSS 클래스와 함께 `PlatformProvider platform="mobile"`도 설정한다. 이를 통해 `Typography`가 `mo` variant를 선택해 가입여부확인 제목의 모바일 heading 크기(22px)를 보여준다. Web 스토리 동작은 유지한다.

## 공통 FilterTabs line 디자인 시스템 규격 (2026-10-26)

Figma 디자인 시스템 `360:42125`(Mobile)·`1261:3529`(Web)의 line 탭을 공통 `FilterTabs` variant로 구현한다. 각 탭은 동일 너비로 나뉘며 기본 하단선은 black.40(#B3B3B3) 1px, 선택선은 black.100 2px이다. 웹 탭 높이는 42px, 모바일은 32px이며 한글 BodyKr3(16px, medium)를 사용한다. 선택된 line 라벨은 검정(primary) 글자색을 사용하며 variant·선택 상태 스타일은 하나의 Panda style object로 합성해 색상 우선순위 충돌을 방지한다. 2개·3개 탭 스토리로 폭 균등 분배와 반응형 높이를 확인한다. 출처는 Figma 디자인 시스템 노드와 `FilterTabs.tsx`, 해당 Storybook 스토리다.

## 1:1 문의 주문상품 조회 및 선택 (2026-10-26)

주문/결제·주문/배송·반품 분류를 선택하면 문의 폼의 두 분류 드롭다운 바로 아래에 주문상품 선택 버튼을 표시한다. Figma 화면에는 `상품정보*` 라벨이 없으므로 추가하지 않는다. 버튼은 PC 180px 폭·오른쪽 정렬, 모바일 전체 폭이며 안내 문구는 PC 오른쪽·모바일 왼쪽 정렬이다. 버튼은 `/support/inquiries/new/order-products` 전용 페이지로 이동한다. 페이지는 `CustomerCenterLayout` 안에서 기간 탭, 주문 목록, 주문별 상품 체크박스, 취소·문의 등록 액션을 표시한다. 조회 기간은 공통 `FilterTabs`의 `fill` variant를 사용하며 미선택은 회색 pill, 선택은 검정 pill로 표시한다. 모바일 버튼 좌우 패딩은 8px로 조정해 다섯 탭을 읽기 쉽게 유지하고, rail inset은 소비처에서 상쇄해 본문 텍스트와 탭 시작·끝을 정렬한다. 조회 결과는 선택 주문과 상품만 문의 작성 화면으로 돌려보내며 브라우저 `sessionStorage`를 통해 이동 중 초안을 전달한다. 일반 레이아웃은 Panda JSX 컴포넌트 props로 표현한다. 스타일 시스템 props를 받을 수 없는 네이티브 요소와 선택자·반응형 조합은 필요한 경우에만 이름 있는 Panda 스타일 상수로 선언한다. `FilterTabs`, `Radio`, `Checkbox`, `Button`을 기능 내부에서 조합하며 공통 컴포넌트 API는 바꾸지 않는다. 조회 기간은 1년(기본)·6개월·3개월·1개월·직접 설정이고 목업 주문 13건을 기간에 따라 필터링한다. 한 주문번호 선택 시 해당 주문 상품을 모두 선택하고 개별 체크 해제/재선택을 허용한다. 선택 완료 후 폼에 주문일·주문번호·상품코드를 표시하며 변경/초기화가 가능하다. 필수 주문 선택이 누락된 상태로 등록하면 기존 `SingleActionDialog`에서 안내한다.

조회 데이터는 `inquiryOrders.data.ts`의 화면 확인용 fixture이며 서버 조회·문의 저장·선택 날짜 API는 연결되어 있지 않다. 기간과 직접 설정 범위는 fixture를 필터링한다. Storybook Web/Mobile에 문의 폼 진입 버튼과 주문상품 조회 독립 페이지 사례를 추가했다. 신규 공통 컴포넌트는 만들지 않았다. 출처는 사용자 제공 Figma `1241:92947`, `93018`, `93295`, `93422`, `93577`, `93733`, `93104`, `93188`, `92216`, `92523`, 첨부 기획 캡처와 작업 트리의 `InquiryNewPage`, `InquiryCategoryFields`, `InquiryOrderProducts`, `InquiryOrderLookupPage`, 선택 전달 helper, 주문 fixture 및 문의 Storybook 시나리오다.

## 모바일 주문 흐름과 신청 화면 (2026-10-23)

Figma 원본은 재인증으로 읽지 못했으며, 사용자가 승인한 첨부 이미지 기준으로 구현했다. 기존 장바구니의 상품·옵션·수량/제한 안내 구성을 유지하고 주문서 연락처·배송 요청은 TextFormField, FormField, Select, TextareaField, CharacterCount로 합성했다. AddressFields의 boxed 변형, 결제 Radio 타일과 완료 화면의 portrait 추천을 사용한다.

`features/orders`는 OrdersPage가 목록·조회 조건·상세 진입·신청·구매확정 상태를 소유하고 OrdersContent/OrdersListContent/OrdersFilters/OrderCard/OrderItemActions가 표현을 나눈다. OrderDetail과 OrderClaimDetail은 OrderCardHeader, OrderHistoryProduct, OrderInformationSection을 재사용한다. 상품 행은 기존 OrderProductSummary, 정보는 DescriptionList, 금액은 AmountRow, 신청은 BottomSheet, 배송조회는 SingleActionDialog·StepIndicator·DataTable, 삭제/구매확정은 ConfirmDialog를 사용한다. 별도 상품 카드·수량 선택기·모달 기반을 복제하지 않는다.

기존 공통 컴포넌트는 기본 동작을 유지한다. OrderProductSummary의 hideAmount는 기본 false, OrderStatusTracker의 compact는 기본 false, StepIndicator의 variant는 기본 standard이며 연결형은 배송조회만 명시한다. 압축 현황의 열 수는 런타임 항목 개수에 맞춘 inline gridTemplateColumns로 지정한다. 기본 현황을 사용하는 마이페이지와 기본 단계를 사용하는 장바구니·주문서·가입 화면은 기존 표시 계약을 유지한다.

`order-policy.ts`가 신청 가능 상태, 잔여 수량, 신청 금액·단일 반품비, 조회 기간과 상태별 집계를 준비한다. 결제완료는 취소, 배송완료는 반품 신청이 가능하며 기존 신청 수량을 제외해 중복 신청을 막는다. 단순변심/사이즈는 5,000원 반품비, 불량/오배송은 0원인 화면용 예제 정책이다. 실제 정책·기간·배송비 정산은 서버 연동 시 확정해야 한다.

MyPageStatusPage의 orders/returns는 OrdersRoute로 연결하며 장바구니 다시 담기는 ShopShell의 기존 add를 호출한다. 주문과 배송 이력·수령인·결제 수단은 fixtures이며 신청/구매확정/삭제는 해당 마운트의 메모리 상태다. 실제 주문 API, 결제 승인, 환불 처리는 추가하지 않았다. Storybook은 src/stories/features/orders에서 목록·빈 상태·상세·취소/반품 상세·배송조회·두 신청 시트와 부분취소 검증을 제공한다.

### 주문 상세 footer 액션 구성 (2026-10-23)

OrderDetail과 OrderClaimDetail은 ContentSection의 header에 기존 OrderCardHeader를, footer에 상세 조회를 마무리하는 버튼을 전달한다. OrderDetail의 삭제·목록 버튼은 기존 Stack gap=4 그룹을 유지하며 두 상세의 바깥 gap=8, 버튼 순서·크기·콜백과 환불 안내 위치를 보존한다. 출처는 위 working_tree_sources의 두 상세 파일이며 브라우저 시각 검증은 수행하지 않았다.

FilterTabs는 기존 소비자 간격을 유지하며 optional railClassName 슬롯으로 주문 필터의 자체 좌우 여백/하단 여백만 조정한다. 신청 시트는 ariaLabel을 명시하며 Footer의 form 속성으로 본문 form과 제출 버튼을 연결한다. 결제 마크는 CheckoutPaymentMark가 담당하고 시안의 미보유 로고는 브랜드 텍스트로 표시한다.

배송지 boxed 전환에서는 기존 AddressFields 기본 disabled 설정을 그대로 사용하면 FormData의 address가 누락된다. CheckoutAddressFields만 fieldOptions에 name·readOnly를 명시하고 disabled를 false로 설정해 검색한 우편번호/주소가 주문 검증에 포함되도록 한다. 다른 주소 소비자의 기본 disabled 계약은 변경하지 않는다.

## 주문·주문서 표시 영역 분리 (2026-10-23)

사용자가 지정한 영역을 아래 내부 구성요소로 분리했다. 기능별 상태와 계산은 기존 소유자에 두며 새로운 공용 atom/molecule API나 DOM 래퍼는 추가하지 않았다. 각 파일은 위 working_tree_sources에 기록한 미커밋 소스다.

| 기존 소유자             | 분리한 구성요소와 입력 계약                                                                             | 보존한 책임                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| OrderTrackingDialog     | OrderTrackingHistory(date)                                                                              | 추적 표의 caption·열 순서·이력 날짜, ContentSection 기본 제목과 gap=3              |
| OrdersFilters           | OrdersDateRange(dates, error, onDateChange, onDateSearch)                                               | 직접설정 조건, 두 날짜 입력과 오류·조회 액션, 기존 입력 크기와 간격                |
| OrderClaimSheet         | ClaimInstructions(kind)                                                                                 | 취소/반품별 안내문, 폼 id·외부 footer submit 연결과 초안 상태는 기존 시트 소유     |
| OrderClaimDetail        | OrderClaimStatus(kind, state)                                                                           | 취소/반품 및 접수/완료 표시와 오류색                                               |
| OrderCard               | OrderDeliveryStatus(label, expectedDate)                                                                | 준비된 상태명과 예정일 표시, 상태 계산은 호출자 소유                               |
| ClaimProductSelection   | ClaimProductChoice(line, checked, onToggle), ClaimProductQuantity(productKey, max, value, onQuantity)   | 체크박스 접근성 이름·상품 표시, 취소에만 수량 표시, 최소 1·잔여 수량 상한·들여쓰기 |
| ClaimAmountSummary      | ClaimAmountBreakdown(amount, fee)                                                                       | 금액/사유 안내 분기와 내부 패딩, 계산 및 예상 환불액은 기존 소유자 유지            |
| CheckoutPayment         | CheckoutPaymentMethods(payment, onPaymentChange), CheckoutPaymentMethodNotice(label)                    | Radio 그룹·선택 이미지·3열 배치와 PC/mobile 최소 높이·선택 테두리·결제별 안내      |
| CheckoutDeliveryRequest | CheckoutDeliveryRequestSelect(value, onValueChange), CheckoutDeliveryMessageField(value, onValueChange) | 상태와 조건부 표시·기존 입력값 보관은 부모 유지, name/id/label·250자·카운터 보존   |
| CheckoutComplete        | CheckoutCompleteHeader                                                                                  | Fragment로 아이콘과 감사 문구 반환, 섹션 gap과 모바일 아이콘 숨김 유지             |
| OrderProductSummary     | 내부 OrderProductSummaryImage(image, name, variant)                                                     | cart/checkout/coupon별 이미지 크기·모바일 패딩·배경·alt, 부모 외부 API 유지        |

기존 FormField/Select/TextareaField/CharacterCount·Radio·Checkbox·NumberStepper·DataTable을 재사용한다. 별도 상태 관리, 컨텍스트, Base UI 신규 도입은 없다. 이미지 부분은 molecule 내부 구성요소이며 독립 공용 컴포넌트로 승격하지 않았다. 기존 OrderProductSummary 및 주문/주문서 PC/mobile 스토리가 상위 조합을 다룬다.

검증: 타입 검사, 지정 범위 ESLint, Panda 생성 포함 프로덕션 빌드 통과. 기존 Storybook 브라우저에서 부분취소 신청 완료·직접설정 날짜 입력 표시·배송 추적 표·결제 변경과 안내 동기화·직접 배송 요청 입력 및 10/250 카운터 갱신을 확인했다. 분리 전후 픽셀 비교는 수행하지 않았다.

## 장바구니 체크와 상품 액션 간격 보정 (2026-10-27)

Figma `962:8877`·`1338:40335`의 모바일 카드 기준으로 체크박스와 X 삭제 버튼을 absolute 배치에서 상단 flex 행으로 옮기고 양끝 정렬했다. OrderProductSummary의 모바일 이미지 슬롯은 96×96px, 이미지와 정보 사이 간격은 16px이다. 텍스트는 성별·상품명 사이 2px, 각 정보 줄 사이 4px 간격을 두며 CartItemRow 액션은 위쪽 6px 간격과 아래쪽 8px 여백을 둔다. 현재 Wishlist 라벨은 body5로 표시한다. 전체 선택/선택 가능 상품과 품절 판정은 기존 CartPage·`isCartItemSoldOut` 계산을 그대로 사용하며, 선택 삭제는 선택 행이 있을 때, 품절 삭제는 품절 행이 있을 때 활성화한다. 상품 선택/삭제 콜백은 바꾸지 않는다.

출처는 위 working_tree_sources의 CartItemRow, Wishlist, CartSelectionBar, CartProductSection과 Figma 노드다. Chrome에서 localhost 장바구니를 375px 모바일 뷰로 열어 상단 체크박스·X 양끝 정렬과 본문 순서를 시각 확인했다. 삭제 동작과 데스크톱 화면은 이번 확인 범위가 아니다.

선택 바의 모바일 `전체 (선택 수/전체 수)` 문구는 기존 body4 크기를 유지하며 괄호 안의 숫자 표기만 medium weight로 표시한다. PC `선택상품 n개` 표시는 유지한다. CartItemRow의 체크박스와 삭제 버튼은 별도 absolute 위치 대신 일반 flex 행으로 정렬하며 상품 콘텐츠 순서를 뒤따르게 한다. 이 구조는 Chrome 모바일 375px 장바구니에서 시각 확인했다.

강조 금액(`emphasis`)은 숫자를 heading7, `원`을 body3로 나눠 표시한다. 일반 금액은 기존 body4 한 줄 표시를 유지하며, 할인 금액은 강조/일반 상태 모두 숫자와 단위에 오류 톤을 적용한다. 기존 AmountRow 사용처의 금액 계산과 합계 값은 변경하지 않는다.

Chrome localhost 장바구니의 375px 화면에서 하단 결제예정금액 표기를 확인했다. 데스크톱 화면은 이번 시각 확인 범위가 아니다.

## IA 구조도 독립 페이지 (2026-10-28)

IA 구조도는 DEVELOPMENT 스토리에서 `/screen-index` 독립 페이지로 이동했다. 검색·상태 필터·계층 접기·현황을 유지한다. 바로가기는 같은 서버의 실제 App Router 페이지로 연결한다. 상품 목록은 IA별 필터 쿼리를 유지한다. PC/MO 링크를 하나의 페이지 링크로 통합하며 플랫폼은 기존 사용자 에이전트 판별을 따른다. 독립 경로가 없는 팝업은 N/A로 표시한다. Storybook URL 환경변수는 사용하지 않는다. 작업 트리 출처: `src/components/features/screen-index/IaStructurePage.tsx`, `src/components/common/layouts/AppLayout/AppLayout.tsx`, 제거한 `src/stories/features/screen-index/IaStructurePage.stories.tsx`.

## src 폴더 구조 승격 (2026-10-28)

shared 내부를 src로 승격했다. 공통 UI는 src/components/common, 기능별 UI는 src/components/features, ShopShell과 플랫폼 상태는 src/context에 둔다. icons·lib·styles·types는 src 바로 아래에서 관리한다. app·data·mocks·stories의 역할과 라우트는 유지한다. 별칭과 Storybook 스타일 참조, Panda 생성 경로, OKF 동기화 규칙을 새 경로에 맞췄다. 작업 트리 출처: tsconfig.json, package.json, scripts/okf-sync.mjs, src/context/ShopShell.tsx, src/components/, .storybook/preview.ts.

## 현재 폴더 구조와 페이지 재사용 정책 (2026-10-28)

`src/app`은 라우트 전용 화면과 상태·표시 조합·Panda 스타일을 소유한다. `src/components/common`은 공통 UI, `src/components/features`는 재사용하는 도메인 UI와 순수 정책, `src/context`는 공통 상태를 소유한다. lib·types·icons·styles·data·mocks는 src 바로 아래에 유지한다. 구 shared 경로는 새 구현이나 import에서 사용하지 않는다.

페이지를 짧은 래퍼로 만들기 위해 전체 화면을 feature에 추출하지 않는다. 독립적인 책임 또는 실제 생산 소비처의 재사용 계약이 있을 때만 하위 구성요소를 분리한다. Storybook 사용만으로는 공용 화면으로 분류하지 않는다. 여러 라우트의 공유 화면과 서버 metadata/클라이언트 경계는 예외로 유지한다. 기존 스킬의 페이지 표시 마크업·로컬 스타일 금지 규칙은 이 정책으로 대체했다.

원격 커밋 25d1c880의 주문 상태 요약·날짜 필터·주문 상세·취소/반품 표시·모바일 배송조회 시트·결제 동의 정렬·회원정보 수신 항목과 주문 WEB/Mobile 스토리를 현재 경로로 반영했다. 원격 배송조회 제목의 지원되지 않는 Typography textAlign prop은 기존 ContentHeader 계약으로 표현했다. 원격 작업 기록의 디자인 출처와 당시 미검증 표시는 보존한다.

이동된 화면의 Storybook은 실제 라우트 또는 IA의 private client 구현을 사용한다. 상태가 필요한 경우 story-only 어댑터로 주입하며 이전 화면을 복사해 남기지 않는다. 모든 stories 파일은 `src/stories`에 두고 기존 Mockup 제외 규칙을 유지한다. 작업 트리 출처: `.codex/skills/component-reusability/`, `src/app/`, `src/stories/features/`, `src/components/features/orders/`.

2Depth·이후 깊이에도 같은 소유권 규칙을 적용한다. 고정 kind로 화면을 선택하는 공용 switch 자체는 재사용 계약으로 보지 않는다. MyPageStatusPage·SupportExperiencePage를 제거하고 해당 라우트에 필요한 분기만 옮겼으며, 실제 공용 기능 UI와 하위 구성요소는 유지한다.

검증 (2026-10-28): 이동한 37개 구현의 JSX가 공백 정규화 후 이전 구현과 일치함을 확인했다. 기존 자동 테스트 62개, 타입 검사, 변경 파일 ESLint, Panda 생성, Next production build와 Storybook build를 통과했다. 브라우저에서 장바구니 옵션·수량·선택·삭제와 선택 주문 완료/상품 제거, 로그인, 모바일 회원정보 수신 동의 저장·취소, PC 주문 날짜/검색 필터와 배송조회 모달, 모바일 배송조회 시트를 확인했다. Storybook의 WEB/Mobile 주문 완료·로그인, 모바일 옵션 저장과 회원정보 취소 시나리오는 실제 페이지 연결 후 기대 상태를 확인했다. 모든 라우트·모든 스토리의 전수 브라우저 검증은 하지 않았다.

## 3Depth 페이지와 공용 인증·모달 구성 (2026-10-28)

3Depth 이상에서도 화면별 제목·설명·완료 이동과 모달 구성은 page.tsx가 소유한다. 휴대폰 인증의 공용 검증·약관·코드·타이머 상태는 usePhoneVerification에 유지하고 화면 전체 import·재수출은 제거했다. 기존 가입 안내 모달과 폼 콘텐츠는 공용 UI로 재사용한다. 독립 아이디 확인 페이지는 공통 ConfirmDialog를 직접 구성하며, 계정 찾기 내부 팝업과 IdConfirmationMessage 본문을 공유한다. 경로별 완료 콜백을 훅에 전달하므로 훅이 라우트나 가입 모달을 소유하지 않는다.

Storybook의 인증 입력·필수 약관 및 폼 감사 시나리오는 실제 가입·잠금 해제 페이지를 사용한다. WEB/Mobile 인증 완료 흐름에는 가입 안내와 잠금 해제 완료 경로를 각각 확인하는 시나리오를 추가했다. component-reusability의 page-ownership 참조에도 3Depth 페이지의 책임과 공유 훅 경계를 명시했다.

작업 트리 출처: `src/components/features/phone-verification/usePhoneVerification.ts`, `src/components/features/find-account/IdConfirmationMessage.tsx`, `src/components/features/find-account/IdConfirmationModal.tsx`, `src/stories/features/phone-verification/`, `src/stories/features/login/AccountUnlockVerification.stories.tsx`, `.codex/skills/component-reusability/references/page-ownership.md`.

3Depth 변경 검증 (2026-10-28): 타입 검사·변경 파일 ESLint/Prettier·Panda 생성·Next production build·Storybook build, 계정 복구 및 라우트 테스트 6개를 통과했다. 실제 페이지의 필수 약관 피드백·가입 인증 안내·모바일 잠금 해제 완료 이동, 아이디 확인의 PC 확인/닫기와 모바일 비밀번호 재설정 이동을 브라우저에서 확인했다. 추가한 WEB/Mobile 인증 완료 스토리는 가입 안내와 잠금 해제 코드 입력 후 기대 화면 상태를 확인했다. 스킬 validator·OKF 검사와 삭제된 화면 import 제거도 확인했다. 전체 기존 스토리 play 함수의 전수 실행은 하지 않았다.

## 미사용 feature TSX 정리 (2026-10-28)

운영 라우트·Storybook·테스트·스크립트의 모듈 참조를 확인하고 외부 사용처가 없는 TSX 12개를 삭제했다. checkout의 CouponDialog·CartCouponOptions·CouponAmountSummary·CouponProductItem, screen-index의 DesignGuidePage·ScreenIndexPage, state의 StatePage, support의 SupportFaq·SupportHours·SupportMileageContent·SupportNotices·SupportNoticeItem이 대상이다. 직접 참조가 없는 8개와 해당 미사용 컴포넌트 안에서만 쓰이던 4개를 함께 제거했다. 빈 state 폴더도 제거했다.

현재 Storybook에서 사용하는 DesignGuideColor·DesignGuideTypography와 실제 /screen-index의 IA private client 구현은 유지한다. 기존 문서 병합에서 누락된 UI 본문을 보관된 병합 사본에서 복구했으며 최신 페이지 소유권·3Depth 기록과 고정된 출처를 보존했다. 위의 CouponDialog 등 과거 구현 설명은 삭제 이전 이력이며 현재 구현 계약이 아니다.

현재 출처: `src/components/features/checkout/CheckoutDiscountSummary.tsx`, `src/components/features/checkout/checkout-coupons.ts`, `src/stories/features/screen-index/DesignGuidePage.stories.tsx`, `src/app/screen-index/page.tsx`. 삭제 경로는 이 제거 기록으로 보존하며 working_tree_sources의 현재 구현 목록에서는 제외했다.

미사용 파일 정리 검증 (2026-10-28): 삭제 후 남은 모듈 참조가 없음을 확인했다. 타입 검사·Panda 생성·Next production build·Storybook build와 주문 합계/앱 라우트 테스트 5개를 통과했다. OKF·포맷·diff 공백 검사를 수행했으며, 복구된 UI 문서의 기존 제목 246개와 고정 출처 13개 및 유효한 YAML 메타데이터를 확인했다. 미사용 구현 삭제 작업이므로 브라우저 회귀는 추가 실행하지 않았다.

## 상품 필터 통합과 플랫폼 파일 전수조사 (2026-10-28)

Desktop/Mobile 이름의 운영 12개·Storybook 45개를 조사했다. 필터 컨테이너 2개는 ProductListingContent에 직접 통합하고 DesktopProductSort는 ProductSortDropdown으로 변경했다. 네 정렬 선택지는 productSortOptions를 드롭다운과 모바일 Radio가 공유한다. 나머지 9개는 사용자가 선택한 단일 부모 범위에 따라 부모 모듈의 로컬 구성요소로 이동하고 자식 파일을 삭제했다. PC 즉시 반영·모바일 초안/적용, 키보드·포커스·스와이프·아코디언·안전 영역과 기존 DOM·스타일을 보존한다. [전수조사 보고서](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/platform-component-audit-2026-10-28.md)에 12개별 처리·호출 관계·45개 스토리 목록과 범위를 기록했다. 다른 단일 부모 컴포넌트로 범위를 확대하지 않았다.

플랫폼 파일 통합 검증 (2026-10-28): 타입·ESLint/Prettier·Panda·Next/Storybook 빌드와 기존 테스트 62개를 통과했다. 브라우저에서 PC 정렬·즉시 필터와 모바일 초안·닫기·적용·검색어 유지 및 이동된 메뉴·푸터·갤러리·런클럽의 주요 동작을 확인했다. [전수조사 보고서](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/platform-component-audit-2026-10-28.md#검증)에 실제 확인 항목과 범위를 기록했다.

## 단일 부모 통합과 도메인 폴더 승격 (2026-10-28)

공통 UI를 포함한 단일 운영 부모 TSX 389개를 부모 모듈로 재귀 통합했다. 의미 있는 로컬 컴포넌트 함수와 Panda 스타일은 모듈 최상위에 둔다. 실제 다중 부모 파일 94개와 기존 운영 부모 없는 파일 30개를 유지하고 경계 예외 2개를 기록했다. 도메인 폴더는 이제 src/components/{도메인}에 있으며 common은 공유 UI다. Storybook은 기존 제목·시나리오와 src/stories/features 범주를 유지한다. [단일 부모 통합 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/single-parent-consolidation-2026-10-28.md)에 변경 전후 관계·이동 목록과 타입/미리보기 계약을 기록했다.

검증: 폴더 승격 후 타입·Panda·Next/Storybook 빌드와 기존 테스트 62개를 통과했다. 이동 함수 409개·초기화 표현식 211개의 구조 비교, PC·모바일 주요 동작 및 스토리 확인 범위는 [통합 검증 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/single-parent-consolidation-2026-10-28.md#검증)에 명시했다.

## Import 자동 정렬 (2026-10-28)

공통 UI·도메인 구성과 Storybook의 import 순서를 ESLint 정책으로 통일했다. Next·외부 패키지·Panda·atoms/molecules/organisms/layouts·기타 내부·상대 경로를 분리한다. 컴포넌트 구현·props·JSX·Panda 스타일·스토리 export와 시나리오는 변경하지 않으며 CSS/SCSS 부수 효과 import 순서를 보존한다.

사용자 승인으로 AccountLockedPage 스토리 끝의 단독 숫자 표현식 `1`을 제거했다. 렌더링·스토리 입력·시나리오는 유지하며 기존 no-unused-expressions 오류의 원인만 제거한다.

## 공용 훅·컨텍스트 import 순서 적용 (2026-10-28)

공통 UI·도메인 구성·Storybook·타입 선언에서 공용 훅·컨텍스트 import를 외부 패키지 바로 다음으로 옮겼다. JSX·Panda 스타일·스토리 시나리오와 export를 유지한다. 119개 파일의 TypeScript AST·주석 비교로 본문·import 대상·타입 표기·부수 효과 경계 보존을 확인했다. `npm run lint:fix` 두 번째 실행에서 파일 바이트 변경이 없었으며 전체 ESLint·타입 검사·테스트 72개를 통과했다. import 순서만 바꾼 이번 작업에서 브라우저·Next/Storybook 빌드는 다시 실행하지 않았다.

## 얇은 래퍼 직접 사용 전환 (2026-10-28)

Codex가 공통 molecules·organisms TSX 61개를 조사하고 사용자 승인 범위의 11파일을 제거했다. 이번 삭제만 반영하면 이 두 계층의 TSX는 50개다. 삭제 전 출처는 `6f76f7334c7eb4ae0279d4340226998aeb4aebf6`이며 변경 후 출처는 아래 운영 파일·스토리의 작업 트리다. 문서의 기존 generated·source_revision·working_tree_sources는 과거 작성 이력으로 보존한다.

- `AccountFormHeader` 사용처 5개를 `ContentHeader` 직접 사용으로 전환했다. h1·PC heading7/MO heading5·제목 ID·body3 설명·tertiary/subtle·간격을 그대로 옮겼다. ContentSection의 기존 header 슬롯·본문 gap과 폼 제목 연결도 유지한다.
- `NameField`, `PhoneNumberField`, `PasswordField`, `BirthDateField`, `VerificationCodeField`, `TextareaField`의 소비처를 `TextFormField`로 전환했다. 기본 레이블·placeholder·password 타입·인증번호 numeric/one-time-code/maxLength=6을 호출부에 명시하고 기존 재정의를 보존했다. 가입 정보·휴대폰 인증의 동적 Field 선택은 이미 모든 값이 지정되어 있어 제거했다.
- 운영·스토리 사용처가 없는 `SectionHeading`, `PageHeader`, `AccountSectionHeader`, `EmailField`도 승인에 따라 삭제했다. Typography의 동명 SectionHeading 스토리는 유지한다. 새 preset·공개 API·호환 래퍼는 없다.
- 운영 14파일(계정·가입·마이페이지·결제·문의 페이지, AccountFormLayout, OrdersRoute, PhoneVerificationContent)과 `src/stories/components/common/molecules/FormFields/FormFields.stories.tsx`를 변경했다. 스토리 제목·play 검증 항목은 유지한다. [헤더 계약](content-sections.md#얇은-제목-래퍼-제거-2026-10-28)과 [필드 계약](form-fields.md#의미별-기본값-래퍼-제거-2026-10-28)에 상세를 기록했다.

### 유지 대상과 후속 후보

`SingleActionDialog`는 확인 버튼·폼 제출과 푸터 계약, `VerificationCountdown`은 시간 표시, `AccountDataList`는 행 변환·빈 상태 조합을 소유하므로 이번 작업에서는 유지 대상으로 판단했다. 같은 파일 안의 작은 함수는 제거해도 파일 수가 줄지 않으므로 이번 범위에 넣지 않았다.

TypeScript checker로 별칭·barrel 재수출을 실제 심볼까지 따라가고 운영 사용처를 재검토했다. 스토리·테스트·타입 전용 참조를 제외한 현재 50개 파일에는 단일 운영 부모 파일 후보가 남지 않았다. Carousel의 재수출 경유 소비처도 여러 부모로 계산하며, 재수출 파일 하나만 보고 단일 부모로 분류하지 않는다. common 범위의 동적 import도 검색했다. 전체 도메인·라우트의 재귀 통합은 이번 조사 범위가 아니다.

| 후속 검토 대상                                                                                          | 관찰과 이번 처리                                                                                                    |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| CompareBar, PersonalizationCard, MemberHero, QuickLinkGrid, SearchCategorySelect, SearchCollectionLinks | 운영·스토리 사용처를 찾지 못한 6개 파일. 별도 정리 후보로 유지한다.                                                 |
| ProductGallery                                                                                          | 운영 사용처 없이 Storybook에서 사용하는 구현으로 유지한다.                                                          |
| ContactCard, StatePanel, PageSection                                                                    | 후속 사용자 승인으로 구현 3개와 전용 스토리 2개를 삭제했다. 위 스토리 전용·미사용 공통 컴포넌트 제거 기록을 따른다. |

### 실제 검증

검증 결과는 이번 제목·필드 래퍼 전환 기준이다. 검증 후 별도로 진행된 ModalDialog API 변경과 SingleActionDialog·ConfirmDialog 제거는 감지했으나 이 작업에서 편집·되돌리지 않았다. 그 동시 변경에 대한 검증 결과를 이 절의 통과 기록으로 해석하지 않는다.

- 타입 검사, 전체 ESLint, Panda 생성, Next·Storybook 빌드, 기존 Node 테스트 72개가 통과했다. Storybook은 의존성의 module-level directive 및 번들 경고를 출력했으나 빌드는 성공했다. 삭제 경로의 src import·타입·재수출 잔여 참조는 없고 동명 Typography 스토리는 남아 있다.
- Ego 브라우저에서 1440px·390px 각각 계정 찾기·비밀번호 재설정·가입 방식·본인인증·휴대폰 인증·가입 정보·로그인 총 14상태를 변경 전후 비교했다. 제목 태그·ID·텍스트·계산된 글꼴·설명 색상·gap·크기와 폼 aria-labelledby, 입력 type·placeholder·inputMode·autocomplete·maxLength·disabled·required가 모두 일치했다. Panda 재생성 후에도 동일한 계산 스타일이 적용되었다.
- 계정 찾기의 빈 값 오류·이름/전화 입력·인증번호 요청과 코드 속성, 비밀번호 재설정의 마스킹·보기 전환·확인값 입력·Enter 제출·완료 모달을 확인했다.
- 변경된 통합 폼 스토리를 1440px·390px에서 직접 조작해 필수 오류와 해제, 비밀번호 보기, 인증번호 7자리 타이핑 시 6자리 제한, textarea 카운터와 제출된 FormData 다섯 값을 확인했다. 만료 상태 스토리의 자동 play와 붉은 오류 안내도 통과했다. 일부 화면 캡처는 CDP 시간 초과로 확보하지 못했으며 픽셀 비교를 수행했다고 주장하지 않는다.
- 최초 정적 Storybook `Molecules/FormFields/Controlled`의 자동 play는 이름 입력 직후 `aria-invalid` 해제 검사에서 실패했다. 원래 HEAD의 스토리와 래퍼 5개를 복원한 별도 빌드에서도 동일하게 재현했다. 후속 분석에서 visible이지만 포커스가 없는 테스트 문서의 focus 이벤트 누락을 확인했다. 브라우저 포커스 에뮬레이션을 켜면 소스 변경 없이 전체 자동 play가 통과한다. [원인과 대조 실험](../development/verification.md#storybook-자동-입력과-브라우저-포커스-2026-10-28)을 참고한다.

## IA 환경별 연결과 작업 파일 (2026-10-28)

DEVELOPMENT/IA 구조도 스토리를 src/stories/features/screen-index에 복원했다. IaStructurePage의 previewEnvironment는 app 또는 storybook이며 기본값은 app이다. 앱은 실제 URL과 페이지 링크를, Storybook은 등록된 WEB·Mobile story ID로 같은 Storybook의 manager를 이동시키는 링크를 표시한다. 상품 목록 스토리는 args의 listing으로 기존 ia-N 필터를 전달한다. 전체 메뉴는 모바일 스토리만, 검색 레이어는 해당 WEB·Mobile 스토리를 제공한다. 플랫폼별 스토리가 없으면 스토리 없음으로 표시한다.

원본 IA/출처 열과 작업 파일 열을 추가했다. 실제 존재하는 라우트 진입 파일과 핵심 구현 파일을 중복 없이 표시하며 삭제 화면은 비활성화하고 파일 미등록을 추정 경로로 채우지 않는다. 원본과 다른 최종 GNB 계층에는 GNB 보완을 표시한다. 검색은 화면명·코드·원본 및 내부 번호·원본 계층·URL·작업 파일을 포함하며 기존 계층 접기·상태·WBS를 유지한다. 파일이나 링크 존재로 완료를 추론하지 않는다.

작업 트리 출처: 위 세 파일. 연결 검사는 원본 251개 행과 내부 번호 유일성, 등록 파일·스토리 ID 존재, 삭제 링크 차단, 검색결과·인증·사이즈가이드 연결을 대조했다. 앱·Storybook 빌드와 타입 검사를 통과했다. 최종 전체 ESLint·타입·변경 파일 포맷 검사와 앱·Storybook 빌드를 통과했다. 빌드 인덱스의 실제 story ID·importPath와 408개 화면별 링크를 대조했고, 기존 265개 내부 번호·86개 상품 목록 쿼리 보존과 삭제 17개 링크 비활성화를 확인했다. 원본 데이터의 문자열 비고·계층은 별도 필드로 대조했다.

브라우저에서는 앱의 로그인 원본 번호 224와 /login URL, src/app/search/page.tsx 경로 검색 및 /search 연결, 표 내부 가로 스크롤을 확인했다. Storybook IA에서 로그인 WEB·Mobile 링크를 각각 이동해 비밀번호 필드를 포함한 화면 렌더링을 확인했다. 가로 스크롤 밖의 링크는 자동 클릭 도구가 접근하지 못해 표를 스크롤하고 DOM 링크 활성화로 검증했다. 스크린샷 캡처가 시간 초과되어 픽셀 기반 시각 검증은 수행하지 않았다.

## 공용 헤더와 섹션 조합 간소화 (2026-10-28)

- 작업 트리 출처: `src/components/common/molecules/ContentHeader/ContentHeader.tsx`, `src/components/common/layouts/ContentLayout/ContentLayout.tsx`, `src/components/common/molecules/MainSection/MainSection.tsx`, `src/stories/components/common/molecules/ContentHeader/ContentHeader.SectionHeading.stories.tsx`.
- `SectionHeader`의 운영 소비처는 ContentLayout 한 곳이었다. 이 파일과 ContentLayout 내부의 별도 ContentHeader를 제거하고 공용 ContentHeader로 제목·설명·액션을 구성한다. Breadcrumb과 설명만/도입부 없음의 조건부 렌더링, sticky 측정은 ContentLayout이 계속 소유한다.
- 공용 ContentHeader에 `eyebrowAs?: 'p' | 'small'`과 가로 배치의 `textGroupProps`를 추가했다. 기본 eyebrow 태그 p와 기존 가로/세로 동작은 유지하며, ContentLayout은 small·블록 텍스트 그룹·하단 정렬·gap 16px·설명 상단 8px·h1 heading7/body5를 명시한다. 제목의 0 margin과 caller className을 보존한다.
- MainSectionHeader 로컬 함수를 제거하고 ContentSection의 title/headerProps로 표현한다. 제목의 web heading5/mobile heading4, 중앙 contentFrame, 8px 액션 간격과 기본/compact 본문 간격, contained/fullBleed/extended 배치는 유지한다. 중첩 스타일의 display와 mx는 css.raw로 추출한다.
- SectionHeader의 기본/설명·액션·강한 구분선 스토리는 공용 헤더 분류로 옮겼다. 기존 Layouts/Content Header의 세 스토리 ID는 유지하고 실제 ContentLayout을 렌더링한다. 제거된 MainSectionHeader의 선언도 정리했다. 운영 파일은 1개 감소하며, 별도 로컬 함수 2개를 제거한다.
- 실제 검증: 2026-10-28 타입 검사, 전체 ESLint, Panda 생성, Next.js 빌드와 Storybook 빌드를 통과했다. Ego 정적 Storybook에서 이전 소스와 수정 소스를 나란히 담은 임시 fixture로 1440px/web·390px/mobile의 intro/sticky/title-only/description-only/empty/main/extended/bleed 16개 조합을 비교했다. main/header/section/제목/설명/small/button의 위치·크기·폰트·line-height·weight·margin·gap·정렬 측정값이 모두 일치했다. 임시 소스는 검증 후 삭제했다. Git 스테이징·커밋은 수행하지 않았다.

## IA 목록 버튼과 엑셀 다운로드 (2026-10-28)

사용자 브라우저 코멘트에 따라 원본 IA/출처 열과 바로가기 아래 URL 텍스트를 제거했다. 실제 페이지 및 WEB/Mobile 미리보기 링크는 버튼만 표시하고 경로 복사와 새 창 열기를 함께 수행한다. 복사 성공·실패를 role=status로 알리며, 경로는 title로도 확인할 수 있다. 실제 URL·소스 경로 검색과 원본 데이터는 보존한다. 이 절은 위 IA 출처 열 표시·Storybook _top 이동 설명을 대체한다.

ContentLayout의 기존 headerAction 슬롯에 엑셀 다운로드 버튼을 배치했다. ExcelJS는 클릭 시 동적으로 불러온다. 현재 필터 결과를 하나의 IA 구조도 시트에 내보내고 헤더 고정·자동 필터·한글 글꼴·셀 줄바꿈과 열 너비를 적용한다. 생성 중 중복 클릭과 빈 결과 다운로드를 막고 생성 실패를 알린다. 실제 경로와 여러 작업 파일을 포함하며 문자열을 수식으로 해석하지 않는다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx, package.json, package-lock.json.

검증: 브라우저에서 헤더·그룹·화면 행이 모두 9열이고 원본 출처 열과 URL 본문이 없는 것을 확인했다. 로그인 버튼 클릭은 /login 복사와 새 창 렌더를 확인했으며 Clipboard API 성공·거부를 테스트 대역으로 각각 검증했다. 복사 거부 시에도 창이 열리고 실패 메시지가 표시됐다. 실제 다운로드한 .xlsx를 ExcelJS로 다시 읽어 필터 1개·전체 266개 데이터 행, 15개 열, 한글·경로·여러 줄 파일 113행·삭제 17행의 빈 링크, 헤더 고정·자동 필터를 확인했다. 빈 검색 결과에서 다운로드 비활성화도 확인했다. 타입·변경 소스 ESLint·포맷 검사 및 앱·Storybook 빌드를 통과했다.

## IA 엑셀 기능 제거 (2026-10-28)

사용자 요청으로 상단 엑셀 다운로드 버튼과 XLSX 생성 코드·다운로드 전용 상태·아이콘을 제거했다. ExcelJS 의존성도 package.json과 lockfile에서 제거했다. 위 엑셀 추가 및 다운로드 검증 기록은 당시 구현의 이력이며 현재 제공 기능이 아니다. 9열 IA 표, 경로 복사·새 창 열기와 복사 결과 안내는 유지한다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx, package.json, package-lock.json.

## 사이드바 탐색 레이아웃 통합 (2026-10-28)

- 작업 트리 출처: `src/components/common/layouts/SidebarNavigationLayout/SidebarNavigationLayout.tsx`, `src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx`, `src/stories/components/common/layouts/SidebarNavigationLayout/SidebarNavigationLayout.stories.tsx`.
- SidebarNavigationLayout의 `appearance`는 기존 default와 support를 구분한다. default는 180px/50px 열 배치와 기존 mobileNavigation·mobileSpacing을 유지한다. support는 190px/98px, 상단 56px/MO24px, SUPPORT 탐색과 모바일 숨김, 최대 1532px 바깥 프레임·1200px 안쪽 폭·34px 안쪽 여백 및 모바일 16px 좌우/40px 하단 여백을 함께 소유한다. 독립적인 폭/여백 조합을 늘리지 않고 실제 사용하는 두 구성을 타입으로 묶었다.
- `breadcrumbItems`는 support에서만 허용하고, 기본 모드의 mobileNavigation/mobileSpacing과 동시에 설정할 수 없게 했다. 빈 breadcrumb는 영역 자체를 생략한다. Support의 main은 바깥 Box 한 개이며 안쪽 Grid는 div다. 기본 모드의 main·본문 minW 0 wrapper는 유지한다.
- CustomerCenterLayout은 SideNavigation/열 배치/PageFrame 대신 `SidebarNavigationLayout appearance="support"`를 사용한다. 제목·설명·custom header·본문·footer/footerAction과 도메인 데이터는 그대로 소유한다. 관련된 모든 고객센터 라우트는 기존 공개 API를 유지한다. MyPageFrame·OrdersRoute와 마이페이지 네 라우트의 기본 호출도 변경하지 않았다.
- SidebarColumns는 두 운영 부모에서 SidebarNavigationLayout 하나로 줄어 Grid 구성에 흡수했다. 별도 구현 파일 1개와 CustomerCenterLayout의 PageFrame 로컬 함수를 제거했다. 전용 스토리와 다른 사용처는 없었다. 재사용 레이아웃의 기본/모바일 scroll·hidden·여백 없음/support/breadcrumb 없음/support 모바일 7개 스토리를 추가했다.
- 검증: 2026-10-28 전체 타입 검사·ESLint·Panda 생성·Next.js 빌드·최종 Storybook 빌드를 통과했다. 변경 전 소스를 임시 스토리에 담아 1440px/web와 390px/mobile에서 default·hidden·mobileSpacing none·support·빈 breadcrumb/푸터 없음·custom header/footer 12개 조합을 Ego로 비교했다. 실제 platform-mobile 클래스와 PlatformProvider를 함께 적용했다. 모든 main/프레임/열/탐색·본문/텍스트 배치·모바일 여백과 속성이 일치했다. 전체 DOM 측정의 11개 조합은 완전히 일치했고, PC mobileSpacing none의 inline 링크 한 개만 rect y/height가 2px/3px 달랐다. 링크 자식의 텍스트 크기·위치와 주변 배치는 동일하고 링크 구현은 변경하지 않았다. 이 차이의 런타임 원인은 확정하지 않았으며 픽셀 기반 일치를 주장하지 않는다. 임시 비교 소스는 삭제했다.

## IA WBS 계획표 갱신 (2026-10-28)

사용자가 대화에 붙여 넣은 퍼블리싱 WBS 표의 앞쪽 계획 시작·종료일과 작업자를 IA에 반영했다. 메인 10/2~5, 로그인 10/6~7, 회원가입 10/8~12, 마이페이지·고객센터 10/15~21, 카테고리·상품 목록·상세 10/7~14, 장바구니·검색 10/22~23, 주문서 10/26~27, 런칭 캘린더 10/28, 기획전 10/29, 이벤트 10/30, About HOKA 11/6~10을 사용한다. 전체메뉴 9/30과 레이아웃 9/21~23은 유지한다.

상품 목록·상세는 조맑은·박서현 공동 작업, 카테고리 상위는 조맑은으로 구분하고, 검색·검색결과는 박서현으로 배정한다. SUPPORT는 고객센터, Company는 About HOKA 일정에 연결한다. 레이아웃 일정은 매핑에 보존하되 존재하지 않는 IA 화면을 추가하지 않는다. 뒤쪽 실적 날짜·수치로 완료 상태를 추론하지 않고 기존 화면 상태와 링크·복사 동작을 유지한다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx. 계획·담당자 매핑 26건과 미배정 EXPLORE를 Node 단언으로 확인했다.

## 화면 폭 반응형·폴더 평탄화·Badge 통합 (2026-10-28)

모바일 경계는 1024px 이하이며 1024px 초과~1200px 미만은 PC 1200px 캔버스를 사용한다. 기존 _mobile 조건과 usePlatform 호출부를 유지했다. 공통의 단일 구현 폴더 60개를 평탄화하고 BadgeLaunchStatus/PromotionBadge를 Badge의 배타적 status/promotion 옵션으로 통합했다. 기존 일반 배지·상품 프로모션 표현과 Storybook 분류를 유지한다. [현재 API·이동 목록·검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/responsive-platform-2026-10-28.md)을 참고한다. 이전 절들의 UA 판별·해당 컴포넌트 경로는 당시 기록이다. 작업 트리 출처: src/components/common/, src/styles/global.scss, src/stories/, src/context/platform.tsx.

## 폴더·반응형·표현 옵션 정책과 스킬 (2026-10-28)

사용자 요청으로 AGENTS.md와 component-reusability에 단일 구현 폴더 평탄화, Badge의 배타적 표현 옵션, 자동 화면 폭/명시적 플랫폼 구분과 상태·포털 검증 기준을 추가했다. 폴더 이동과 컴포넌트 삭제의 범위를 분리하고 기존 다중 파일 폴더·기본 호출부·도메인 정책을 보존한다. 상세 절차는 .codex/skills/component-reusability/references/folder-and-responsive.md 및 wrapper-consolidation.md를 따른다. [현재 구현 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/responsive-platform-2026-10-28.md)을 참고한다. 작업 트리 출처: AGENTS.md, .codex/skills/component-reusability/SKILL.md와 위 참조 문서.

## 상품 이미지와 홈 배너 최적화 (2026-10-28)

공통 ProductThumbnail과 ProductGallery, 상품 상세 이미지·확대 뷰어·특징 이미지, 홈 HeroSlide를 next/image로 전환했다. 이미지의 기존 CSS 비율·크롭·호버·확대 동작은 유지하고 sizes를 지정했다. ProductThumbnail의 lazy 옵션과 기본 eager 동작을 유지하며, 상품 상세 첫 이미지와 홈 첫 슬라이드는 eager로 요청한다. 홈 첫 슬라이드에만 fetchPriority=high를 지정한다. 갤러리 Storybook의 임시 문자열은 실제 로컬 이미지 경로로 바꿨다. SVG 아이콘과 업로드 미리보기는 이번 범위에 포함하지 않았다.

외부 상품 이미지는 기존 Deckers CDN 원본 URL을 유지하며 next.config.ts에서 HTTPS dms.deckers.com/hoka/image/upload/**만 허용한다. CDN의 기존 변환 위에서 Next 이미지 최적화를 사용하므로 성능 개선 수치는 별도 측정이 필요하다. 작업 트리에서 lint·타입 검사와 프로덕션 빌드를 확인했고, 브라우저에서 홈 배너·로컬/외부 상품 썸네일·PC 상세 이미지의 최적화 URL 및 로딩을 확인했다. 스크린샷 캡처는 브라우저 도구 시간 초과로 완료하지 못했다.

## Next.js 기능 채택과 런타임 경계 (2026-10-28)

RootLayout에서 next/font/local로 HOKA 8개·Pretendard 9개 폰트를 등록하고 CSS 변수로 기존 타이포그래피에 연결한다. 기존 굵기·기울임·swap·fallback 순서는 유지한다. 모든 정적 face가 preload되는 것을 피하기 위해 preload=false를 명시하고 adjustFontFallback=false로 기존 fallback을 보존한다. 프로덕션은 Next 생성 폰트 파일을 사용하고, Vite 기반 Storybook만 .storybook/fonts.scss에서 동일 원본 파일을 등록한다. 전역 SCSS의 프로덕션 @font-face 중복은 제거했다.

상품 확대 뷰어는 route-local shell이 선택 상태·닫기·Escape·포커스·스크롤 복귀를 유지하고, _components/ProductDetailViewerContent.tsx의 갤러리를 next/dynamic으로 요청 시 로딩한다. 해당 파일의 단일 생산 부모는 상품 상세 page.tsx이며, 지연 청크 경계가 통합 예외 사유다. ProductDetailImage는 페이지와 지연 갤러리의 두 생산 부모가 공유하므로 src/components/product에 둔다. 로딩 상태 및 갤러리 오류 경계는 부모가 제공하고 닫기 버튼은 로딩 성공 여부와 무관하게 유지한다.

검증: lint·타입 검사·Next 프로덕션 빌드·Storybook 빌드, 기존 테스트 77개를 확인했다. 프로덕션 브라우저에서 폰트 preload 0건과 실제 face 로딩, 갤러리 청크의 클릭 전 미요청/클릭 후 요청, Escape 후 원래 버튼으로의 포커스 복귀를 확인했다. Storybook 주문서에서 원래 HOKA·Pretendard face 로딩도 확인했다. 갤러리 청크 요청 차단 시 오류 안내·닫기·포커스 복귀와 375px 모바일 주문서 표시를 확인했다. 해당 갤러리 청크는 이 빌드에서 1,875바이트(gzip 1,042바이트)였으며 전체 페이지 속도 개선 수치는 측정하지 않았다. 작성: codex/gpt-6, 2026-10-28T09:57:37.856Z. 출처는 working_tree_sources의 이번 변경 파일이다.

## Next.js 기능 채택 정책과 스킬 (2026-10-28)

AGENTS의 Next.js integration policy와 component-reusability의 nextjs-integration 참조에서 이미지·폰트·URL 상태·동적 로딩·메타데이터·외부 스크립트의 선택 기준, native 예외, Storybook 및 단일 부모 예외를 연결했다. 정책은 무조건적인 next/ 치환이나 미요청 기능 확장을 요구하지 않는다.

설치된 App Router 동적 로더의 loading 콜백이 오류 경계 역할을 하지 않는 점과 거절된 lazy 모듈의 재시도 한계를 명시한다. component-reusability 스킬 검증을 통과했다. 작업 트리 출처: AGENTS.md, .codex/skills/component-reusability/SKILL.md, .codex/skills/component-reusability/references/nextjs-integration.md.

## Storybook 설정 타입 오류 수정 (2026-10-28)

.storybook/preview.ts의 Preview 타입을 루트 storybook 패키지가 아닌 현재 프레임워크 @storybook/nextjs-vite에서 가져오도록 수정했다. tsconfig.json이 .storybook/**/*.ts도 검사하도록 하여 설정 파일을 편집기와 npm run typecheck가 같은 프로젝트 기준으로 확인한다. 이 과정에서 드러난 main.ts의 readdirSync 문자열/버퍼 추론은 encoding=utf8 명시로 정리했다. 폰트 SCSS import와 스토리 발견·Mockup 제외 동작은 유지한다. 작성: codex/gpt-6, 2026-10-28T10:03:47.372Z. 작업 트리 출처: .storybook/preview.ts, .storybook/main.ts, tsconfig.json.

## 미사용 공통 UI 17개 제거와 사이드 탐색 소유권 통합 (2026-10-28)

사용자가 승인한 미사용·Storybook 전용 공통 UI 정리 범위다. 정의 외 소스 참조가 없던 CompareBar·PersonalizationCard·MemberHero·QuickLinkGrid·SearchCategorySelect·SearchCollectionLinks 6개와 운영 사용처가 없던 ActionButton·EmailSignupField·IconBrand·Link·Navigation·Pagination·PaymentLogo·ProgressBar·SortIcon·ToggleButton·ProductGallery 11개를 제거했다. 후자의 전용 스토리 11개, EmailSignupField 전용 FooterEmail 시나리오와 PC/MO 재노출, ToggleButton 전용 컴파일 타입 사례도 제거하고 다른 폼·버튼 검증은 유지했다. 기존 기록의 삭제 경로는 당시 출처이며 현재 API가 아니다. 이미지 등 공용 정적 자산은 이번 삭제 범위에 포함하지 않았다.

SideNavigation은 유일한 운영 부모 SidebarNavigationLayout 모듈로 이동했다. 탐색 함수는 모듈 최상위에 유지하고 기존 JSX·Panda 스타일·활성 및 비활성 처리·PC/모바일 동작을 그대로 보존했다. SidebarNavigationGroup 타입은 레이아웃이 소유하며 CustomerCenterLayout은 새 타입 경로를 사용한다. 기존 SideNavigation 스토리는 새 소유 모듈에서 가져오고 title·스토리 ID·시나리오는 유지한다. 단순 이동을 위한 클라이언트 지시문은 추가하지 않았으며 함수에 Hooks는 없다. 구현 17개 제거와 별도 모듈 1개 통합으로 운영 컴포넌트 TSX 파일은 18개 감소한다. ProductListingPage·SupportTabs·MainSection 등 실제 재사용 중인 구성은 유지한다.

작업 트리 출처: 위 working_tree_sources와 삭제된 src/components/common/의 17개 구현·SideNavigation.tsx, src/stories/components/common/의 전용 스토리 11개 및 SideNavigation 스토리, PC.Validation.stories.tsx·MO.Validation.stories.tsx. 검증: npm run lint:fix·npm run lint·npm run typecheck·Panda 생성·Next production build·Storybook production build를 통과했다. 폼·이메일·import 순서 51개와 빌드 후 App Router 2개 테스트가 통과했다. 이동 전후 SideNavigation 함수 본문을 비교하여 동일함을 확인했다. 새 정적 Storybook을 별도 6018 포트에서 Ego로 실행해 레이아웃 7개 상태의 PC 180px/고객센터 190px 탐색 폭, 활성 링크, main 1개, 모바일 가로 탐색·숨김·여백 옵션과 본문 표시를 검사했다. 기존 PC/MO Inheritance play가 오류 표시·접근성 검사를 거쳐 오류 해제까지 도달함을 확인했다. 스크린샷 캡처는 CDP 시간 초과로 완료하지 못했으므로 시각 비교를 통과했다고 기록하지 않는다. 구현 TSX는 Docs·type-test를 제외한 src/components 기준 98개에서 80개로 감소했다. Storybook의 모듈 지시문·빌드 성능 경고는 빌드 실패가 아니며 전체 접근성 검수 완료를 뜻하지 않는다.

## Button의 아이콘 모드와 문서 소유권 통합 (2026-10-28)

Button은 variant="icon"에서 아이콘 버튼의 실제 치수 size(숫자 px 또는 CSS 길이), shape, tone, color와 직접 children을 지원한다. 기본 36px·square·currentColor이며 hover 배경은 투명하게 유지하고 키보드 포커스 outline은 표시한다. 버튼 type·form·ref·disabled도 보존한다. tone="disabled"는 색상 표현이며 실제 disabled와 별개다. loading은 일반 버튼과 같이 aria-busy와 비활성화를 적용한다. 일반 버튼의 size 상관관계는 ButtonSizingProps·ButtonTextProps로 유지하고 아이콘 전용 계약은 ButtonIconProps로 구분한다. ButtonLink·더보기·소셜 인증·모달 액션은 기존 텍스트 버튼 계약을 유지한다.

운영 IconButton 구현을 제거하고 호출부 및 상품 상세 preview 타입은 Button variant="icon"을 사용한다. Button/Button.tsx는 src/components/common/atoms/Button.tsx로 평탄화하며 호환 전달 파일은 남기지 않는다. ButtonDocs와 IconButtonDocs는 src/stories/components/common/atoms/의 기존 Button·IconButton 스토리 디렉터리로 이동했다. 문서 비교·아이콘 선택·복사 기능과 기존 스토리 title·ID는 유지하고 생성 코드는 새 import와 variant를 사용한다. Button.type-test.tsx는 src/types/type-tests/로 옮겨 기존 tsconfig include로 계속 검사한다. 운영 UI 파일은 1개 줄고 문서 2개·타입 검증 1개가 운영 컴포넌트 트리 밖으로 이동했다.

작성: codex/gpt-6, 2026-10-28T10:35:32.412Z. 출처는 위 working_tree_sources의 이번 작업 트리 변경이며 기존 source_revision의 검증 기록과 구분한다.

검증: npm run typecheck·npm run lint·Panda 생성·Next production build·Storybook production build가 통과했다. form-controls·import-order·OKF 회귀 테스트 60개와 빌드 후 App Router 테스트 2개가 통과했다. 변경 파일의 Prettier 검사도 통과했다. 새 정적 Storybook을 별도 6028 포트에서 Ego로 실행해 기본 36px·원형 24px 치수, 직접 SVG 자식, 실제 disabled·loading/aria-busy, 375px 키보드 포커스와 모바일 바텀시트 클릭·Enter 닫기/다시 열기를 확인했다. 기존 일반 ButtonLink의 /support/faq 링크를 확인했고 두 문서의 렌더링과 코드 복사 결과를 페이지 내 Clipboard API 테스트 대역으로 검사했다. 아이콘 예제 코드는 평탄화된 Button import와 variant="icon"을 포함한다. 전체 화면의 픽셀 비교나 전체 접근성 인증을 수행했다는 뜻은 아니다. 기존 Storybook 번들 지시문·성능 경고는 빌드 실패가 아니었다.

## 더보기·소셜 버튼의 부모 표시 옵션 통합 (2026-10-28)

Button·ButtonLink는 loadMore 옵션으로 남은 수량 또는 현재/전체 페이지 수와 라벨·라벨/카운터 타이포그래피를 표시한다. 두 수량 방식은 배타적이고 loadMore와 custom children도 함께 사용할 수 없다. 기존 LoadMoreButtonContent의 JSX를 부모 모듈 내부 렌더 helper로 옮겨 별도 공개 컴포넌트를 추가하지 않았다. 래퍼 제거 전 Typography가 내부 텍스트를 직접 탐지하지 않던 바깥 스케일은 명시적 language로 보존하고 라벨·카운터의 개별 타이포그래피는 유지한다. ButtonLink의 href·탐색 의미와 일반 children 방식, Button의 variant/size 상관관계는 유지한다.

Button.social은 kakao/naver 제공자와 login(기본)/signup 외형을 받으며 기존 전체 너비·18px 아이콘·색상과 hover/focus/disabled 표현을 보존한다. 인증과 요청 상태는 호출부가 소유한다. 소셜 모드에서는 충돌하는 variant·icon·colorway·fullWidth·className·style·loadMore를 허용하지 않으며 크기는 tall/short다. icon 모드에도 loadMore/social을 허용하지 않는다. 기존 아이콘 모드와 폴더 평탄화의 동시 변경은 보존했다.

LoadMoreButton·SocialAuthButton 구현 2개를 제거했다. 쿠폰·리뷰·고객센터 footer 및 로그인·가입 호출부를 새 옵션으로 전환하고, 전용 스토리를 Atoms/Button/LoadMore와 Atoms/Button/Social로 이전해 의미 있는 시나리오를 유지했다. 이전 전용 title·ID는 새 소유 경로로 바뀌며 소스·IA에서 그 ID를 참조하지 않음을 확인한다. 타입 검증에는 상호 배타적 옵션·소셜 크기 제약과 기존 일반/아이콘 모드를 함께 검사한다.

작성: codex/gpt-6, 2026-10-28T10:45:56.487Z. 위 working_tree_sources의 이번 변경을 출처로 기록하며 검증 결과는 후속 기록에 남긴다.

더보기·소셜 옵션 통합 후 검증: 타입 검사·전체 린트·Panda 생성·Next/Storybook production build가 통과했다. 폼·import 순서 56개와 App Router 2개 테스트가 통과했고 18개 PC/375px 표시 사례의 DOM·계산 스타일 비교가 일치했다. 자세한 검증은 [더보기·소셜 버튼 부모 옵션 검증](../development/verification.md#더보기소셜-버튼-부모-옵션-검증-2026-10-28)을 참고한다.

## 도메인 레이아웃 소유권과 고객센터 제목 조합 (2026-10-28)

AccountPageLayout은 src/components/account/AccountPageLayout.tsx로, CustomerCenterLayout은 src/components/support/CustomerCenterLayout.tsx로, OrderPageLayout은 src/components/orders/OrderPageLayout.tsx로 이동했다. 계정 프레임은 로그인·회원가입·휴대폰 인증의 공용 계약이며, 주문 프레임은 장바구니·결제의 진행 단계와 폭·여백을 소유한다. 범용 ContentLayout과 SidebarNavigationLayout은 common/layouts에 유지한다. 세 레이아웃의 공개 props와 서버/클라이언트 경계는 유지하고 소비처의 직접 import를 변경했다. 이전 경로의 forwarding 파일은 두지 않는다. 운영 구현 파일 수는 동일하다.

CustomerCenterLayout은 기본 제목·설명·타이포그래피를 ContentSection의 title/headerProps로 전달한다. 직접 ContentHeader를 생성하는 중복 조합을 제거했으며, 사용자 지정 header(명시적 null 포함)와 footer/footerAction의 배타적 API는 유지한다. h1, PC heading6과 모바일 제목 선택, body3 설명 및 override 순서, gap=0, 고객센터 사이드 탐색과 하단 버튼을 보존한다. 하단 액션 스토리는 src/stories/features/support/CustomerCenterLayout.FooterAction.stories.tsx로 이동하고 기존 title과 스토리 ID를 유지한다.

작업 트리 출처: src/components/account/AccountPageLayout.tsx, src/components/support/CustomerCenterLayout.tsx, src/components/orders/OrderPageLayout.tsx, src/components/common/layouts/ContentSection.tsx, src/stories/features/support/CustomerCenterLayout.FooterAction.stories.tsx 및 해당 레이아웃을 사용하는 src/app 라우트와 PhoneVerificationContent.tsx. 변경 시점: 2026-10-28T10:47:12.663Z.

검증: 변경 파일 ESLint·Prettier 검사와 Panda CSS 생성을 통과했다. TypeScript AST 비교로 소비처의 import 외 본문이 이동 전과 동일함을 확인했으며, 기존 레이아웃 경로 참조가 src·.storybook·tests에 남지 않았다. Git index는 변경하지 않았다. Ego 개발 Storybook에서 FAQ·1:1 문의·장바구니·회원가입 안내의 PC/모바일 8개 시나리오를 확인했다. 각 시나리오의 main과 main 내부 h1은 하나이며 고객센터 탐색의 PC 표시/모바일 숨김과 제목 크기를 확인했다. 스크린샷 캡처는 CDP timeout으로 완료하지 못했다. 전체 typecheck는 동시 변경 중인 src/types/type-tests/Button.type-test.tsx의 social/loadMore 타입 검사 관련 6개 진단으로 실패했으며 이번 레이아웃 관련 진단은 없었다. 별도 임시 출력 경로의 Storybook 빌드는 정적 파일 images/icon/rating 복사 중 EEXIST로 실패했다. 해당 병행 작업과 정적 복사 오류는 이 범위에서 수정하지 않았다.

## 공통 레이아웃 3개 계층 이동 (2026-10-28)

MainSection·OrderActionBar·ModalDialog의 구현을 src/components/common/molecules에서 src/components/common/layouts로 이동했다. MainSection은 영역의 중앙 정렬·contained/fullBleed/extended 폭과 반응형 간격, OrderActionBar는 PC 일반 배치와 모바일 하단 고정, ModalDialog는 제목·스크롤 본문·푸터·오버레이 프레임을 소유한다. ModalDialog는 BottomSheet와 같은 layouts 계층에 둔다. 공개 props·함수 본문·클라이언트 경계는 유지하며 OrderActionBar의 컴포넌트 주석만 한영 형식으로 정리했다.

실제 호출부 import와 MainSection 선언 계약 경로를 갱신했다. 전용 스토리 5개를 src/stories/components/common/layouts의 같은 이름 폴더로 이동하고 MainSection·OrderActionBar·ModalDialog·ConfirmDialog·SingleActionDialog의 Storybook title을 Layouts로 변경했다. 이에 따라 해당 스토리 ID의 접두사도 molecules에서 layouts로 변경된다. 기존 이력의 출처 경로는 당시 기록으로 유지한다. 검증 결과는 아래에 별도로 기록한다.

작업 트리 출처: src/components/common/layouts/MainSection.tsx, src/components/common/layouts/OrderActionBar.tsx, src/components/common/layouts/ModalDialog.tsx, src/types/component-contracts/components-common-layouts-MainSection.d.ts 및 src/stories/components/common/layouts/{MainSection,OrderActionBar,ModalDialog}.

검증: 변경 TS/TSX·선언 파일 34개의 ESLint --fix·Prettier 검사 통과, 두 번째 ESLint 수정 없음. TypeScript AST로 이동한 세 구현의 import·주석을 제외한 본문 동일성을 확인했고 인덱스도 변경하지 않았다. Panda CSS를 임시 경로로 추출하고 Storybook을 별도 임시 출력 폴더에 빌드해 통과했다. 생성된 Storybook index에서 Layouts/MainSection·OrderActionBar·ModalDialog·ConfirmDialog·SingleActionDialog 등록을 확인했다. 기존 경로 참조는 src·.storybook·scripts·tests에 남지 않았다. 전체 tsc --noEmit --incremental false는 이번 이동에서 수정하지 않은 src/types/type-tests/Button.type-test.tsx의 @ts-expect-error 위치와 social/loadMore 배타적 타입 관련 오류 6건으로 실패했다. Storybook 빌드에는 의존 패키지의 module-level directive 및 플러그인 시간 경고가 있다. Next 빌드와 브라우저 상호작용 검증은 이번 경로 이동에서 실행하지 않았다.

## 보조 TS 모듈의 사용처별 배치 (2026-10-28)

컴포넌트가 페이지에 통합된 뒤 남은 보조 TS 모듈 33개를 실제 소비자에 따라 재배치했다. 라우트 전용 모듈은 해당 app 경로, 셸 데이터는 data, 공용 훅은 hooks, 컨텍스트는 context, 공용 주소 타입은 types, 전화번호 유틸은 lib에서 관리한다. 재사용 컴포넌트와 함께 쓰는 catalog 필터·orders 정책·care 데이터·Carousel 컨텍스트 등은 유지한다. 비밀번호 검증의 중계 export를 제거하고 기존 lib/passwordValidation을 직접 사용한다. [이동 목록과 검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/ts-module-ownership-2026-10-28.md).

작성: codex/gpt-6, 2026-10-28T10:52:23.370Z. 이번 작업 트리 출처는 위 working_tree_sources이며 고정 source_revision의 과거 이력과 구분한다.

## 계정 프레임의 중복 본문 flex 제거 (2026-10-30)

비밀번호 재설정·본인인증 화면에서 `AccountPageLayout.contentCss`로 반복하던 `display:flex`·세로 방향·불필요한 gap을 제거했다. 각 화면의 `ContentSection`이 자체 간격을 소유하며, 본인인증의 두 번째 안내는 기존 `mt=4`를 유지한다. `AccountPageLayout.pageCss`는 제거했다. 별도 외곽 여백이 필요한 계정 잠금 해제 완료와 회원가입 완료는 각 페이지의 Panda `Box`에서 main·500px 중앙 본문과 기존 간격을 직접 지정한다. 공통 `fillMobileViewport`는 모바일 최소 높이만 적용한다. 작업 트리 출처: 해당 `src/app/login`, `src/app/signup` 화면과 `AccountPageLayout.tsx`.

## 계정 프레임 모바일 여백과 직접 JSX 스타일 (2026-10-30)

`AccountPageLayout`의 모바일 최소 화면 높이 옵션 `fillMobileViewport`를 제거했다. 모바일 하단 여백은 공통 64px로 두고, 프레임 스타일은 별도 CSS 상수 없이 `<Box as="main">`의 Panda props에 선언한다. 작업 트리 출처: `AccountPageLayout.tsx`와 해당 옵션 사용처.

회원가입 완료 화면은 바깥 `VStack`에 `alignItems="stretch"`와 `textAlign="center"`를 지정해 자식 폭은 채우고 제목·안내 문구는 가운데 정렬한다. 버튼 간격은 `Box pt="8"`으로 두고, ButtonLink에 지원되지 않는 레이아웃 props를 전달하지 않는다. 불필요한 `HStack` 래퍼는 제거한다. 작업 트리 출처: `src/app/signup/complete/page.tsx`.

회원가입 약관 목록과 약관 상세 제목은 필수 표기를 `[필수]`, 선택 표기를 `(선택)`으로 구분한다. 보기 버튼의 접근성 이름도 같은 표기를 사용한다. 작업 트리 출처: `src/app/signup/terms/_components/SignupTermsContent.tsx`.

## 계정 찾기 화면 구성 정리 (2026-10-30)

계정 찾기 제목·설명의 기존 PC/MO 글자 스타일과 10px/3 토큰 간격을 `ContentSection.headerProps`로 전달한다. 제목-본문 gap 10/8 토큰, AccountPageLayout의 500px 중앙 본문 폭·최소 높이 600px과 결과 모달은 유지한다. 본문 위치에 영향이 없는 데스크톱 좌우 여백 재정의는 제거하고 모바일 좌우 4 토큰은 공통 기본값을 사용한다. 모바일 뷰포트 높이는 공통 `fillMobileViewport` prop을 사용한다. 단일 자식만 감싸던 본문 flex 스타일은 제거했다. 이름·휴대폰·인증번호 필드는 `FindAccountContent`의 form 안에 직접 배치해 마크업 순서를 읽을 수 있게 하고, 한 화면에서만 쓰던 두 필드 컴포넌트와 사용되지 않는 타입 계약 선언을 제거했다. 각 필드 속성·간격·콜백은 유지한다. 기본 화면은 `FindAccountRouteContent`가 상태를 소유하고 `FindAccountContent` 표시 UI를 사용하며, 고정 오류·인증번호·만료 미리보기도 같은 표시 UI를 사용한다. 작업 트리 출처: `src/app/login/find-account/_components/FindAccountContent.tsx`, `FindAccountStatePreview.tsx`, `src/types/component-contracts/app-login-find-account-page.d.ts`.

## 로그인 버튼 묶음 간격 (2026-10-30)

`LoginContent`의 `LoginForm`에서 아이디·비밀번호·아이디 저장 영역 뒤의 로그인/소셜 버튼 묶음을 별도 `Stack`으로 배치하고 위 여백을 6 토큰으로 설정했다. 폼 경계와 제출·링크 동작은 유지한다. 작업 트리 출처: `src/app/login/_components/LoginContent.tsx`.

## Fieldset 공통 초기화 (2026-10-30)

Panda preflight가 꺼진 프로젝트에서 `src/styles/global.scss`의 base 레이어가 `fieldset`의 기본 margin·padding·border를 0으로, min-width를 0으로 초기화한다. 로그인·가입·계정 찾기·장바구니·주문·상품 필터·문의·인증·마이페이지 화면의 동일한 지역 `css` 초기화를 제거했다. 각 fieldset의 disabled 상태와 자식 구성은 유지한다. 작업 트리 출처: `src/styles/global.scss`와 해당 `src/app`, `src/components` 소비처.

## 계정 화면 공통 하단 여백 (2026-10-30)

사용자 확인에 따라 `AccountPageLayout`의 데스크톱 하단 여백은 로그인·회원가입 화면 모두 124px을 기본으로 사용한다. 로그인과 가입 단계의 중복 `pageCss` 하단 여백을 제거했다. 모바일 기본 하단 여백 8 토큰과 가입 완료 화면의 모바일 124px 예외는 유지한다. 작업 트리 출처: `src/components/common/layouts/AccountPageLayout.tsx`, `src/app/login/_components/LoginContent.tsx`, `src/app/signup/_components/SignupContent.tsx`, `src/app/signup/complete/page.tsx`.

## AccountPageLayout 공통 레이아웃 경로 복귀 (2026-10-28)

AccountPageLayout을 src/components/account/AccountPageLayout.tsx에서 src/components/common/layouts/AccountPageLayout.tsx로 이동했다. 계정 데이터·인증 정책 없이 본문 폭·중앙 정렬·반응형 여백·선택적 제목과 액션을 배치하는 책임을 기준으로 공통 layouts에서 관리한다. 기존 API·구현·폼 연결·클라이언트 경계는 그대로 유지하고 로그인·회원가입·휴대폰 인증의 실제 import를 갱신했다. 이전 도메인 이동 기록의 경로는 당시 이력으로 유지하며 현재 경로는 이 절을 따른다. 작업 트리 출처는 src/components/common/layouts/AccountPageLayout.tsx와 해당 src/app 및 PhoneVerificationContent.tsx 소비처다.

검증: 변경된 구현·소비처 11개 파일의 ESLint --fix와 Prettier 검사, 전체 tsc --noEmit --incremental false를 통과했다. 이동 전후 구현 파일 내용이 동일하고 기존 스테이징 인덱스가 유지됨을 확인했다. src·.storybook·scripts·tests에서 components/account/AccountPageLayout 참조가 남지 않았다. 경로 이동으로 렌더링 본문은 변경하지 않았으며 이번 이동에서는 브라우저·Next/Storybook 빌드를 실행하지 않았다.

## SystemStatusPage 공통 organisms 이동과 래퍼 제거 (2026-10-28)

전체 화면 점검의 모바일 본문은 ‘보다 안정적인 환경을 제공하기 위해’와 ‘서비스를 점검 중입니다.’ 뒤에서 줄을 바꿔 세 줄로 표시한다. `SystemStatusPage.tsx` 작업 트리에서 전체 화면 점검에만 Panda의 모바일 조건으로 첫 줄바꿈을 표시한다. 2026-12-22 로컬 Edge에서 `/maintenance/preview-full-screen`의 375·494·1024px 세 줄과 1025·1280px 두 줄, `/maintenance`의 494px 두 줄을 확인했다.

`SystemStatusPage.fullScreen`의 기본값은 `false`다. 점검 전용 화면은 최소 높이 `100svh`의 중앙에 안내와 호출자가 전달한 점검 정보를 표시한다. 전체 404와 서비스 이용 불가 화면은 헤더 아래 남는 화면을 채우며, 설계서의 두 줄 안내와 ‘메인 페이지로 가기’ 링크를 표시한다. 출처는 [이랜드 화면설계서](https://www.figma.com/design/4cJ1LkWUgme3lklyQ9U8qr)와 `SystemStatusPage.tsx` 작업 트리다.

일반 셸을 사용하는 기본 화면과 전체 화면 미리보기는 같은 `SystemStatusPage`에서 표시한다. 기본 점검 화면의 정보 표에는 일시와 선택적 사유가 표시된다. 사용자 브라우저 코멘트에 따라 전체 화면 점검은 PC·모바일 안내 문구를 18px로 표시한다. `26.12.22 00시 00분 ~ 27.01.01 11시 00분`을 가운데 정렬하고, 섹션 간격 32px에 일정 문단의 위 여백 10px을 더해 안내 문구와 일정 사이를 42px로 유지한다. 일정 문단의 배경과 안쪽 여백은 제거한다. [IA 연결과 직접 확인 경로](routing.md#시안-기반-에러-진입점-2026-10-20).

SystemStatusPage를 src/components/not-found에서 src/components/common/organisms/SystemStatusPage.tsx로 이동했다. 404·점검·서비스 오류가 함께 쓰는 아이콘·제목·설명·점검 정보·홈 버튼 구성을 공통 organisms에서 소유한다. 기존 status·maintenance props와 렌더링 본문은 유지한다. 고정 status만 전달하던 NotFoundPage 래퍼는 제거하고 상품·런클럽의 데이터 없음 분기, 404 라우트 및 스토리에서 SystemStatusPage status="not-found"를 직접 사용한다. src/app/not-found.tsx의 클라이언트 경계는 유지한다. 기존 스토리 파일·title·ID는 유지하며 404 시나리오의 기본 args에 status를 지정한다. IA 화면 연결의 소스 파일 경로도 현재 구현으로 갱신했다. 과거 기록의 경로는 당시 이력으로 유지한다. 작업 트리 출처는 공통 SystemStatusPage·src/app/not-found.tsx·src/app/screen-index/screenConnections.ts와 변경 소비처·스토리다.

검증: 변경 파일 11개의 ESLint --fix·Prettier 검사와 두 번째 수정 없음, 전체 tsc --noEmit --incremental false, 별도 임시 파일 Panda CSS 추출, 임시 출력 폴더 Storybook 빌드를 통과했다. SystemStatusPage 구현 내용은 이동 전과 동일하며 작업 전 스테이징 인덱스를 유지했다. src·.storybook·scripts·tests의 이전 구현 경로 참조를 제거했다. NotFoundPage 이름의 스토리·시나리오 파일은 기존 스토리 ID 유지를 위해 남으며 제거된 운영 래퍼를 import하지 않는다. 브라우저 상호작용과 Next 빌드는 이번 변경에서 실행하지 않았다.

## ProductDetailImage 공통 molecule 이동 (2026-10-28)

ProductDetailImage를 src/components/product/ProductDetailImage.tsx에서 src/components/common/molecules/ProductDetailImage.tsx로 이동했다. 상품 상세 본문과 확대 뷰어의 두 import를 갱신했다. next/image의 1600×1600 크기·기존 sizes·eager/lazy 선택·선택적 확대 버튼·대체 텍스트와 API를 그대로 유지했다. IdConfirmationMessage는 이번 이동 범위에 포함하지 않는다. 작업 트리 출처는 공통 ProductDetailImage와 src/app/products/[id]/page.tsx·_components/ProductDetailViewerContent.tsx다.

검증: 변경 TSX 3개의 ESLint --fix·Prettier 검사, 전체 tsc --noEmit --incremental false, 임시 파일 Panda CSS 추출을 통과했다. 이동한 구현 내용이 원본과 동일하고 기존 스테이징 인덱스가 유지됨을 확인했다. src·.storybook·scripts·tests에 이전 구현 경로 참조가 남지 않았다. 이번 경로 이동에서 Next/Storybook 빌드와 브라우저 검증은 실행하지 않았다.

## 런클럽 분류 배지 통합 (2026-10-28)

Badge에 runClubCategory: 'Road' | 'Trail' 옵션을 추가하고 RunClubBadge.tsx를 제거했다. RunClubPage와 app/running/run-club/[sessionId]/page.tsx의 두 운영 사용처는 Badge를 직접 사용한다. 분류 라벨·배경·글자색만 공통 배지가 소유하며 세션 데이터와 필터·신청 정책은 run-club에 유지한다. 공통 배지에서 RunClubSession을 import하지 않는다. 운영 구현 파일 수는 1개 감소한다.

runClubCategory는 일반 children, status, promotion 및 별도 variant·tone·shape·weight와 타입으로 배타적이다. 기존 기본 배지와 출시 상태·프로모션 옵션은 유지한다. 런클럽 분류는 span HStack과 내부 Typography를 유지하며 PC 높이 28px·패딩 8px·body4, 모바일 높이 20px·세로 패딩 0·가로 8px·body5와 bold, Road #dfff00/#000 및 Trail #5d6825/#fff를 보존한다. 새 모드의 className은 바깥 span에 적용되고 native span 속성도 전달한다.

공용 Badge 스토리에 Road·Trail의 기본/명시적 모바일 4개 시나리오를 추가했다. src/types/type-tests/Badge.type-test.tsx에서 정상 카테고리와 native 속성, children·status·promotion·variant 혼용 및 미지원 카테고리를 검사한다. npm run typecheck와 npm run panda가 통과했다. 변경 파일 ESLint fix·Prettier를 적용했다. Ego 개발 Storybook에서 런클럽 목록·상세의 PC/모바일 4개와 일반 filled·COMING·복수 프로모션·빈 프로모션 4개를 전후 비교했고 라벨·태그·높이·패딩·색·모서리·글자 크기·두께·행간이 동일했다. 전체 프로덕션/Storybook 빌드는 이번 작업에서 실행하지 않았다.

작업 트리 출처: src/components/common/atoms/Badge.tsx, src/components/run-club/RunClubPage.tsx, src/app/running/run-club/[sessionId]/page.tsx, src/stories/components/common/atoms/Badge/Badge.stories.tsx, src/types/type-tests/Badge.type-test.tsx. 기록 시점: 2026-10-28T11:14:23.062Z.

## 화면 바인딩 계약 보완 (2026-10-29)

상품 목록의 서버 결과·전체 건수·hasMore·조회 상태를 받을 수 있게 했다. 리뷰의 상품명·이미지·옵션·구매일을 항목 데이터로 표시하고, 인증·결제·저장 액션의 요청 중·실패 상태를 추가했다. 기존 PC/모바일 스타일과 단일 라우트 소유권은 유지한다. [연결 계약과 적용 범위](data-binding.md).

작성: codex/gpt-6, 2026-10-29T00:06:17Z. 출처는 위 working_tree_sources의 현재 작업 트리이며 API 연동 완료를 의미하지 않는다.

## 콘텐츠 이미지의 Next Image 전환 (2026-10-29)

홈·상품 목록 프로모션, 상품 옵션·카드·주문 요약, 문의 주문 선택, 장바구니 옵션, 결제 브랜드, 로케일 국기 및 ShopShell의 브랜드/메뉴 이미지를 `next/image`로 전환했다. 기존 크기·aspect ratio·object-fit·alt 의미를 유지하고 실제 레이아웃에 맞춘 `sizes`를 지정했다. MainContentCard의 배경 이미지는 fill 이미지로 바꾸고 overlay 그라디언트를 별도 장식 레이어로 유지한다. 밝기 분석용 Canvas `new Image()`는 픽셀 샘플링이 필요해 그대로 둔다.

체크박스·라디오·필터·Icon의 상호작용 상태와 임의 src/mask 렌더링은 콘텐츠 이미지와 계약이 달라 네이티브 `<img>`로 유지한다. 외부 이미지 허용 호스트·경로와 원본 URL은 변경하지 않았다. 작업 트리 출처는 frontmatter에 기록했다. 검증: 변경 TSX 포맷과 `npm run okf:check` 통과. 타입 검사와 Webpack 컴파일에서 이 변경 파일의 오류는 없었으나, 전체 타입 검사는 기존 `.next/types` App Router props 오류 6건으로 실패했다. 기본 Turbopack 빌드는 샌드박스의 프로세스 포트 바인딩 제한으로 중단됐고, ESLint는 `eslint-plugin-perfectionist` 미설치로 실행되지 않았다. 브라우저 시각 검증은 수행하지 않았다.

## 공통 스토리의 소유 컴포넌트 통합 (2026-10-29)

병합된 컴포넌트의 옵션 사례는 소유 컴포넌트의 기본 스토리 파일과 하나의 Storybook title 아래에 둔다. ModalDialog의 SingleAction·Confirm, Button의 LoadMore·Social·IconButton, Checkbox의 Consent, Typography의 ProductListingTitle·ChoiceLabels, ContentHeader의 SectionHeading, RatingStars의 Selection, ContentLayout의 Header 사례 63개를 기본 파일 7개로 통합하고 분리 파일 11개를 제거했다. 독립 컴포넌트의 등록은 유지한다.

하위 export에는 용도 접두사를 붙인다(예: SingleActionDefault, ConfirmDefault, LoadMoreDisabled). 이전 title·스토리 ID는 새 소유 경로로 변경되며 호환용 등록은 남기지 않는다. src·.storybook·scripts·tests에서 제거된 파일과 이전 ID의 활성 참조를 확인했다. 과거 절의 경로는 당시 작업의 출처로 보존한다.

이전 meta의 args·render·play·decorators·parameters·argTypes는 해당 사례에 보존한다. ContentHeader의 기본 제목·설명과 Typography의 기본 variant가 다른 사례에 섞이지 않게 초기값을 명시적으로 해제한다. ModalDialog의 기존 web decorator와 모바일 덮어쓰기, 폼 제출·확인·취소·Escape·포커스 복귀, Checkbox 제어 상태와 약관 링크, Button의 커스텀 문서 및 아이콘 선택 Controls·코드 복사·비교 표를 유지한다. 별점 방향키 검증은 비동기 선택 반영을, 기존 ModalDialog 검증은 닫힘 애니메이션 완료를 waitFor로 기다린다. 프로덕션 컴포넌트 API·렌더링은 변경하지 않았다.

작성: codex/gpt-6, 2026-10-29T00:28:50Z. 작업 트리 출처: frontmatter의 공통 스토리 파일 7개. 검증 결과는 아래에 기록한다.

검증: 변경 전후 TypeScript 전체 검사(`npm run typecheck -- --incremental false`), 변경 스토리 7개의 ESLint·Prettier 검사, Storybook 정적 빌드를 통과했다. 전체 공통 스토리 등록 조사에서 동일 component의 중복 기본 파일은 없고, 생성 index에서 이전 파일 11개의 등록 제거와 새 스토리 63개의 고유 ID를 확인했다. ego-browser에서 이전 사례 63개와 기존 대표 사례 9개, 총 72개를 렌더링하고 play 오류 없이 통과했다. 모바일 사례는 375px, PC는 1280px에서 확인했다. 브라우저 포커스가 없는 상태에서 발생하던 별점 키보드 검증 오류는 페이지에 실제 포커스를 준 뒤 재검증했다. Next 애플리케이션 빌드는 스토리 전용 변경이므로 실행하지 않았다.

## 남은 화면 바인딩과 전체 인계 주석 (2026-10-29)

기존 시각 구성과 Panda 스타일을 유지하며 도메인별 입력/현재 목록/비동기 변경 계약과 공통 BindingFeedback을 적용했다. 실패 시 초안과 현재 화면을 남기고 성공 시에만 이동/초기화한다. 서버 목록의 totalCount/hasMore를 항목 수와 분리했으며 실제 상품·공지·문의·신청 ID를 사용한다.

환불은 기존 시트의 상품 수량/사유/상세내용과 서버 견적·접수 논리만 반영했다. 원 결제수단으로 환불하고 환불계좌·무통장 입금 기능을 추가하지 않았다. 결제수단 등록은 승인된 범위의 버튼/안내 모달/결제사 위임이며 카드 입력 폼은 없다. 매장 지도는 변경하지 않았다.

라우트/도메인 Context/표시 타입/공통 필드·카드/콘텐츠 fixture에 [개발팀 바인딩] 주석으로 실제 연결 위치와 남은 미연동 지점을 표시했다. 새 외부 서비스나 디자인 변경을 포함하지 않는다. [계약](data-binding.md#전체-소스의-주석-탐색)과 [검증](../development/verification.md)을 참고한다.

작성: codex/gpt-6, 2026-10-29T01:12:53Z. 이번 작업 트리의 출처는 working_tree_sources에 추가했으며 기존 고정 커밋 출처/검증 이력을 보존했다.

## IA 작업 파일 자동 갱신과 개발 연결 범위 (2026-10-29)

IA 표의 작업자 열·담당자 데이터와 담당자 검색을 제거하고 WBS 일정은 유지한다. 표는 8열이며 페이지/Storybook 링크, 상태와 계층 접기 동작은 유지한다. 작업 파일은 모든 UI 의존성이 아니라 화면 진입점과 실제로 연결된 `[ 개발팀 바인딩 ]` 주석의 도메인·컨텍스트·표시 데이터 파일을 표시한다. 기존 공백 없는 표기도 인식한다. 공통 UI, 범용 훅, 목 데이터와 Preview는 제외하고, 전역 ShopShell은 연결 소유자까지만 안내해 각 화면에서 헤더·푸터 전체로 확장하지 않는다. 목록의 파일 전부를 수정해야 한다는 의미가 아니다.

screenConnections.ts에는 IA별 진입 파일만 등록한다. scripts/screen-files.mjs가 TypeScript 경로 별칭·상대 경로·재수출·리터럴 dynamic import/require를 해석해 sourceGraph.generated.json을 생성한다. 순환 참조와 중복을 제거하고 삭제된 경로와 타입 전용 import는 표시하지 않는다. 파일 3개를 우선 표시하고 나머지는 details로 펼치며 전체 연결 파일을 검색한다. 신규 IA 화면과 진입점의 의미 연결은 소유자가 등록해야 하고, 변수로 계산한 import·암묵적 부모 layout·외부 패키지는 추론하지 않는다. Git 수정 이력이나 API 구현 여부를 뜻하지 않는다.

작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx, src/app/screen-index/screenConnections.ts, src/app/screen-index/sourceGraph.generated.json, scripts/screen-files.mjs, package.json, tests/screen-files.test.mjs. Codex는 8열 정렬·펼치기·연결 파일 검색과 공통 Button 미노출, 375px 내부 가로 스크롤을 브라우저에서 확인했다. 생성기 테스트와 파일 추가·이동·삭제 watch 검증을 통과했다.

작업 파일의 화면 표기에서는 공통 src/ 접두사만 생략한다. 접힌 추가 파일에도 동일하게 적용하고 title에는 전체 경로를 남긴다. 원본 sourceFiles·생성 그래프와 전체 경로 검색은 유지한다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx.

## IA 두 행 구성과 작업 파일 전체 표시 (2026-10-29)

각 화면은 두 tr로 표시한다. 화면명 셀은 rowSpan=2로 묶고 첫째 행은 구분·코드·WBS·상태·실제 페이지 또는 Storybook 링크·비고를 표시한다. 둘째 행은 colSpan=6으로 작업 파일 전체를 줄바꿈해 표시한다. 폴더/대분류는 7열 단일 행을 유지한다. 더보기와 파일 목록 내부 스크롤을 제거하고 미등록 파일은 -로 표시한다. 삭제/제외 상태 안내, src/ 생략·전체 경로 title·검색 및 자동 탐색은 유지한다. 이 절은 앞선 8열·파일 3개/더보기 표시 설명을 대체한다. 표 최소 너비는 1300px이며 모바일은 기존 표 내부 가로 스크롤을 사용한다.

작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx. Codex는 타입 검사·변경 파일 ESLint/Prettier·Panda 생성을 통과했다. 브라우저에서 266개 화면 모두 rowSpan=2와 뒤따르는 colSpan=6이 맞고, 더보기 및 구현 파일 미등록 문구가 없음을 확인했다. 회원가입 안내의 검색 결과와 두 행 화면을 확인했고 전체 접기 후 파일 행이 남지 않음, 375px 내부 가로 스크롤을 확인했다. 새 프로덕션 빌드와 Storybook play는 실행하지 않았다.

작업 파일은 파일별 4px 모서리·테두리·패딩이 있는 배지로 구분한다. 일반 파일은 연회색 바탕, 파일명이 정확히 page.ts/tsx/js/jsx인 진입 파일은 보라색 바탕·테두리·강조 글자로 표시한다. 기존 code 의미·전체 경로 title·src/ 생략과 전체 파일 줄바꿈 표시를 유지한다. 공통 Badge의 계약이나 스타일은 변경하지 않고 이 개발용 경로 표시에 로컬 Panda cva를 사용한다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx. 브라우저에서 상품 상세 진입 파일과 일반 파일의 배경·테두리·글자색 차이를 확인했다.

## IA 플랫폼별 디자인·퍼블리싱 상태 (2026-10-29)

NAV 카드에서 진행 막대·완료/작업 중/대기/지연 범례와 상태별 건수를 제거하고 영역명·화면 수·영역 필터만 유지한다. 긴급 이슈 카드를 제거했다. 기존 통합 완료율·진행 막대 대신 전체 화면 수를 표시한다. 도구막대의 통합 상태 집계 칩도 제거하고 네 항목별 필터를 제공한다.

상태는 PC 디자인, MO 디자인, PC 퍼블리싱, MO 퍼블리싱 네 열이다. 디자인은 received(수급)/missing(미수급)/null(-), 퍼블리싱은 ready(완료)/working(진행중)/pending(대기)을 독립적으로 받는다. 사용자가 디자인 확인 전 - 표기를 선택했으므로 기본 디자인은 null이다. 퍼블리싱 기본값은 기존 통합 IA 상태를 PC·MO에 동일 이관하며, 플랫폼별 검증이 완료되었다는 의미가 아니다. 초기값 출처는 배지 title로 알린다. 파일·스토리 존재나 퍼블리싱 완료 여부로 디자인 수급을 추정하지 않는다.

IA 관리 소유자는 IaStructurePage의 progressOverrides에 내부 IA 번호별 Partial<ScreenProgress>를 전달한다. 생략한 필드는 기본값을 유지하고 전달받은 값은 현재 props에서 읽어 교체 시 다시 반영한다. 상태 변경·저장 API나 사용자 편집 UI를 새로 구현하지 않았다. PlatformProgress 스토리의 IA 233/234는 실제 현황이 아닌 PC/MO 차이 검증용 fixture다. 삭제/제외는 네 진행 상태와 분리해 비고에 보존하고 상태 열에는 -를 표시한다.

표는 네 상태 열을 포함한 10열이며 화면명 rowSpan=2, 작업 파일 colSpan=9로 이전 두 행 구성을 유지한다. 최소 너비는 1600px이다. 파일 배지·page 강조·전체 파일 표시·src/ 생략·검색·링크 복사·계층 접기를 유지한다. 이 절은 이전 통합 상태 집계, 7열/8열 및 colSpan=6 설명을 대체한다.

작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx, src/app/screen-index/storybookLinks.ts, src/stories/features/screen-index/IaStructurePage.stories.tsx, tests/screen-progress.test.mjs. Codex는 전체 lint·타입 검사·Panda 생성·Next 프로덕션 빌드, 신규 진행 상태 테스트 2개 및 기존 파일 그래프 테스트 1개를 통과했다. 앱에서 NAV 16개·진행 막대/상태 텍스트/긴급 카드 없음, 266개 화면의 10열·행 병합을 확인했다. 디자인 수급 필터는 확인 전 값을 수급으로 취급하지 않으며 확인 전 필터에 삭제 제외 249개가 나타난다. Storybook fixture에서 수급/미수급·완료/진행중/대기의 플랫폼별 차이와 필터, WEB/Mobile 링크를 확인했다. 이번 작은 모바일 레이아웃과 Storybook play 전체 재검증은 하지 않았다.

Storybook 프로덕션 빌드도 별도 출력 폴더 .tmp-ia-progress-storybook-20261029에서 통과했다. 이는 전체 Storybook play 실행과 구분한다.

## IA 헤더·본문의 두 줄 정렬 (2026-10-29)

사용자가 지정한 HTML 구조에 맞춰 헤더와 화면 데이터 모두 7개 물리 열의 두 행으로 정렬했다. 메뉴/화면계층과 구분은 rowSpan=2, 첫째 행은 화면코드·실제 페이지 또는 Storybook 미리보기·PC 디자인·MO 디자인·비고/이슈다. 둘째 행은 WBS(colSpan=2)·PC 퍼블리싱·MO 퍼블리싱·작업 파일이다. 파일 전용 한 행 전체 병합과 반복 작업 파일 라벨을 제거하고 마지막 열 안에 모든 파일 배지를 표시한다. 일정이 있는 대분류는 두 행으로 표시해 기존 WBS를 보존하고, 추가 정보 없는 폴더는 한 행으로 유지한다.

표 최소 너비는 1300px, 화면계층 최소 너비는 320px이며 헤더는 줄바꿈하지 않는다. 이 절은 이전 10열/작업 파일 colSpan=9 배치를 대체한다. PC/MO 상태 데이터·필터·미확인 디자인 -·기존 퍼블리싱 이관 및 파일 검색·강조 배지·링크는 유지한다.

작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx. Codex가 타입 검사·변경 파일 ESLint/Prettier·Panda 생성과 diff 검사를 통과했다. 앱 전체 tbody와 두 행 thead의 rowspan/colspan을 7열 그리드로 대조해 누락·겹침이 없음을 확인했다. 회원가입 화면의 두 행과 대분류 WBS, 1535px 헤더 시각 확인, 375px platform-mobile에서 두 행 헤더·내부 가로 스크롤, 전체 접기 뒤 남은 파일 없음도 확인했다. Storybook fixture에서 디자인 수급/미수급은 윗줄, 퍼블리싱 완료/대기는 아랫줄이고 WEB/Mobile 링크가 유지됨을 확인했다. 이 표 배치 변경에 대해 프로덕션 빌드와 전체 Storybook play는 다시 실행하지 않았다.

사용자 요청으로 IA 구조도 제목 아래의 FO.html 기준·디자인 수급/퍼블리싱 안내 설명(description prop)을 제거했다. 제목·breadcrumb·현황·NAV·상태와 두 줄 표는 유지한다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx.

## 첨부 디자인 대비 IA 검토 비고 (2026-10-29)

IA 비고는 원본 메모와 `screenReviewNotes`를 목록으로 함께 표시하며 검색에도 포함한다. 날짜별 항목 분리·중복 제거와 기존 두 줄 표·작업 파일 배지는 유지한다. 이번 변경은 디자인 대비 미적용 UI와 서비스 연결 대기의 기록이며 실제 회원가입·로그인·고객센터·마이페이지·장바구니·주문 컴포넌트를 수정하지 않는다. [영역별 소스 대조](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-source-comparison-2026-10-29.md)를 참고한다. 작업 트리 출처는 `src/app/screen-index/_components/IaStructurePage.tsx`, `src/app/screen-index/storybookLinks.ts`다.

## 첨부 시안의 PC·MO UI 반영 (2026-10-29)

6개 영역의 PC 표·그리드·모달·연락처/바로가기와 기존 MO 흐름을 반영했다. 마이페이지 기본 프레임은 1200px 중앙 정렬이며 기존 centered 모드는 유지한다. Panda TSX 스타일과 기존 Typography/Button/ModalDialog/NumberStepper를 재사용한다. [구현 범위·출처·검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-implementation-2026-10-29.md).

## Ghost 버튼을 아이콘·텍스트 용도로 분리 (2026-10-29)

공통 Button의 `ghost` variant를 제거했다. 아이콘 전용 호출은 기존 크기와 접근성 이름을 유지해 `variant="icon"`으로 옮겼고, ShopShell 메가 메뉴의 텍스트 항목은 무배경 텍스트 버튼인 `plain`으로 전환했다. 클릭 가능한 메가 메뉴 바깥 영역은 버튼 스타일 API가 필요 없는 네이티브 버튼으로 바꿨다. 퍼블리싱 가이드와 Button Storybook 문서에서도 ghost 예시를 제거했다.

작업 트리 출처는 frontmatter의 Button, ShopShell, ModalDialog, ProductOptionList, 문의·상품 라우트 및 Button 문서 파일이다. Panda 생성·Prettier·diff·OKF 검사를 통과했다. 전체 타입 검사는 생성된 App Router 타입의 기존 오류와 `DesignGuideTypography.tsx`의 기존 Typography 비교 오류로 실패했다. 변경 파일 ESLint는 설치되지 않은 `eslint-plugin-perfectionist` 때문에 실행할 수 없었다. 브라우저 시각·상호작용 검증은 수행하지 않았다.

## FilterTrigger compact 높이 40px 적용 (2026-10-29)

`Button.filterTrigger`의 compact 높이를 32.2px에서 40px로 조정했다. regular와 높이를 통일하고, compact의 좌우 14px·14px 글자와 regular의 좌우 24px·16px 글자는 유지한다. ButtonDocs와 퍼블리싱 가이드의 치수 설명도 현재 값에 맞춘다. 출처는 위 `working_tree_sources`의 Button, ButtonDocs, ButtonGuide다.

퍼블리싱 가이드의 보조 버튼 예시는 공통 Icon을 Filter Trigger보다 앞에 배치하고 타임라인도 같은 `auxiliaryVariants` 목록을 사용해 순서를 일치시킨다.

## 아이콘 버튼 hover 배경 제거 (2026-10-29)

`Button`의 `variant="icon"`은 기본 hover 상태에서도 배경을 투명하게 유지한다. ShopShell의 닫기·뒤로가기 버튼에만 있던 hover 배경 재정의도 제거했으며, 포커스 표시와 버튼 동작은 유지한다. 출처는 `src/components/common/atoms/Button.tsx`와 `src/context/ShopShell.tsx`다. 시각 검증은 아직 수행하지 않았다.

Typography 가이드의 사용 코드는 Button 가이드와 같은 JSX 구문 색상을 사용한다. 두 화면이 `renderGuideCode`를 공유해 태그·속성·문자열·구두점 색상을 일관되게 표시한다. 출처는 `src/app/publishing-guide/_components/GuideCode.tsx`, `ButtonGuide.tsx`, `TypographyGuide.tsx`다. 브라우저 시각 검증은 아직 수행하지 않았다.

## 퍼블리싱 가이드 코드 구문 색상 통일 (2026-10-29)

Typography 가이드 코드에도 Button 가이드와 같은 태그·속성·문자열·구두점 색상을 적용한다. 공통 `renderGuideCode`를 두 가이드에서 사용하며 표시 문자열과 복사 코드는 그대로 둔다. 출처는 `src/app/publishing-guide/_components/GuideCode.tsx`, `ButtonGuide.tsx`, `TypographyGuide.tsx`다. 브라우저 시각 검증은 아직 수행하지 않았다.

## 퍼블리싱 고정 상태 표현 재사용 (2026-10-30)

기존 Empty·검색 결과 없음·오류·완료·상세·편집 표시 UI를 고정 preview에서 재사용한다. 주문/신청내역/상품목록/문의/계정/가입의 경계와 남은 디자인 결정은 [상태 preview 인계](publishing-state-previews-2026-10-30.md)를 참고한다. 기본 화면의 서비스 연결 계약은 유지하며 preview는 입력·체크·모달 닫기 등 로컬 확인 조작만 제공한다.

## TextInput 포커스 테두리 겹침 (2026-10-30)

기본 `TextInput`의 `:focus-visible` outline은 2px 굵기를 유지하고 offset을 -2px로 두어 기존 입력 테두리 위에 겹쳐 표시한다. 바깥 여백에 별도 테두리가 추가되지 않는다. boxed `FormField`의 inset box-shadow와 `SearchField` 내부 입력의 outline 제거 동작은 그대로 유지한다. 출처는 `src/components/common/atoms/TextInput.tsx`다. 브라우저 시각 검증은 수행하지 않았다.

## 툴팁 호버 지연 옵션

`HelpTooltip`의 선택적 `hoverDelay`는 마우스 호버로 여는 지연 시간을 밀리초로 지정한다. 생략 시 기존 라이브러리 기본값을 유지한다. 상품 상세 Tech Specs는 `0`을 전달한다. 출처는 사용자 요청과 `src/components/common/molecules/HelpTips.tsx` 작업 트리다.

## 툴팁·토글팁 공통 사용 기준 (2026-10-30)

Figma의 [사용 기준](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=274-7275&m=dev)과 [네 방향 컴포넌트](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=342-38101&m=dev)를 기준으로 `HelpTooltip`은 짧은 보조 설명에, `HelpToggletip`은 제목·설명과 선택적 확인 액션을 담는 도움말에 사용한다. 둘 다 상·하·좌·우 방향과 i/? 안내 아이콘을 지원하며 포털에서 렌더링한다. Figma의 흰 `color/bg/secondary` 배경은 프로젝트의 `surface.default`를 사용한다. 로그인 아이디 저장 안내는 현재 `HelpToggletip`으로 제목과 설명을 표시한다. 서비스 API 연결에는 변화가 없다.

말풍선의 그림자를 한 번 적용하고 화살표를 본체에 1px 겹친다. 토글팁 본체 너비는 상·하단 192px, 좌·우측 164px이다. 좌·우측 화살표 이미지는 회전 후 영역의 가운데에 둔다. 현재 소스에서 좌·우측 화살표의 렌더링 영역은 8×17px이다. 퍼블리싱 가이드의 별도 탭에는 사용 기준, 두 유형의 네 방향 예시, 코드 복사와 타임라인을 제공한다. 타임라인 앵커는 사이트 헤더 높이 + 16px의 스크롤 여백을 사용한다. 출처는 `HelpTips.tsx`, `HelpTipsGuide.tsx`, 로그인 `LoginContent.tsx`, 가이드 `page.tsx`와 위 Figma 노드 및 SVG 세 개다.

2026-10-30 로컬 브라우저에서 가이드의 우측 툴팁 열기·닫기, 상단 토글팁 확인 닫기, 네 방향 화살표 위치, 좌우 164px·상단 192px 본체 너비, Tooltip·Toggletip 타임라인 링크의 고정 헤더 아래 위치를 확인했다. 좌우 화살표 크기와 로그인 도움말은 이후 작업 트리에서 사용자가 조정했으며 조정 후 모바일 시각 검증은 수행하지 않았다. Panda 생성과 OKF 검사는 통과했다. 전체 타입 검사에는 변경 범위 밖의 `.next/types/app/products/page.ts` 및 `.next/types/app/running/run-club/page.ts` 오류가 남아 있다.

## 문의 대기·완료의 단일 목록 (2026-10-30)

대기/완료를 별도 화면으로 만들지 않고 `InquiryListPreview.items` 배열의 항목별 상태로 표시한다. 기본 fixture는 서로 다른 ID의 대기·완료 각 1건이며 기존 InquiryListItem과 답변 토글을 재사용한다. PC/MO 문의 Storybook도 Pending·Answered 대신 통합 List를 표시한다. 첨부 관련 기존 시나리오는 유지한다. [URL과 인계 계약](publishing-state-previews-2026-10-30.md#문의-목록-통합-2026-10-30).

## 디자인 가이드 Mono 섹션 제거 (2026-10-30)

사용자 요청으로 `DesignGuideTypography`의 빈 `Typography · Mono` 섹션과 전용 목록·표 스타일을 제거했다. 한영 비교표와 variant 코드 복사 기능은 유지한다. 작업 트리 출처는 `src/components/screen-index/DesignGuideTypography.tsx`다. Storybook Typography 직접 URL에서 한영 비교 제목과 복사 버튼이 표시되고 Mono 제목이 없는 것을 브라우저 DOM으로 확인했다. 변경 파일 ESLint와 Prettier 검사를 통과했다.

## IA 상품 공통 화면과 연결 표 (2026-10-30)

상품 목록·상세는 각각 기존 디자인/퍼블리싱 두 행을 유지하고 중복 WBS·작업 파일을 합쳐 표시한다. 네 상태는 현재 필터 결과의 모든 화면 값이 같으면 공통값, 다르면 혼합이다. null과 값의 차이도 혼합이며 삭제/제외의 진행값은 null로 취급한다. `progressOverrides`는 매 렌더에서 읽어 교체를 즉시 반영한다. 비고는 중복 제거 후 접어서 표시하고 연결 분류 경로를 펼쳐 확인한다. 원본 IA 수와 두 공통 항목으로 묶인 수를 하단에 함께 표시한다.

대분류 행은 기존 그룹과 같은 D1·폴더·분류명·원본 screens 수·대분류 구성을 사용한다. 오른쪽 다섯 칸은 colSpan=5로 합쳐 CAT_MEN, CAT_WOMEN, CAT_SHOES, CAT_COMMON을 나열하며 현재 결과의 분류만 표시한다. 두 공통 항목 뒤, 다음 대분류 전에 연결 메뉴 버튼을 하나만 둔다. 기본 접힘이며 전체 접기·펼치기·검색에 연동한다.

사용자 후속 피드백으로 연결 표는 Depth1·중간 분류·서브 메뉴 경로의 3열 트리로 정리했다. 상품 목록·상세의 동일 메뉴 경로를 합친 86개 메뉴를 Depth1·중간 분류별로 묶고, 각 중간 분류는 한 행에 표시한다. 세부 메뉴는 Best, New, Coming Soon처럼 쉼표로 연결해 td 하나에 모으며 더 깊은 경로의 화살표와 원본 순서를 유지한다. 개별 IA 번호·네 상태·화면 링크·비고는 트리에 반복하지 않는다. 개별 URL·번호·상태는 원본 데이터와 검색·필터 계약에 유지하고, 화면 링크·상태·비고·파일은 공통 항목에서 확인한다. 연속된 동일 Depth1만 중간 분류 행 수에 맞춰 rowSpan으로 병합하고 tbody의 분류 th는 배경색 없이 세로 중앙에 배치하며 경계선을 남긴다. 바깥 표의 7열과 두 행 헤더는 유지한다. 전역 공통 컴포넌트나 상품 서비스·등록 데이터는 변경하지 않는다.

검증: Codex가 앱에서 연결 86/71개, MEN/WOMEN/SHOES/공통 60/60/36/1개, 메뉴명·URL 검색, 검색 자동 펼침·결과 없음·상태 필터·전체 접기·Enter 접기를 확인했다. 최종 3열 트리·86개 중복 제거 메뉴·MEN 33개 메뉴·검색 일치 메뉴 1개, 버튼이 두 요약 항목 뒤에 하나만 배치됨, 기본 접힘·전체 접기·펼치기·Enter 접기 및 분류 th 투명 배경을 DOM으로 확인했다. 이후 대분류 오른쪽 colSpan=5와 CAT 코드 나열 변경은 정적 검사로 확인했다. 앱 375px에서 body 폭 375px와 표 내부 가로 스크롤을 확인했다. Storybook ProductProgress fixture에서 혼합 상태와 props 교체 후 필터 결과·공통 상태 갱신, WEB/Mobile 링크와 개별 listing 인수를 확인했다. Storybook 대표 링크 새 창 열기·경로 복사 피드백과 기존 7열/수정 전 5열 표의 병합도 확인했다. 타입 검사·변경 TSX ESLint/Prettier·Panda 생성과 기존 상태 테스트 10개를 통과했다. 모바일 스크린샷 캡처는 CDP 타임아웃으로 시각 검증을 완료하지 못했다. 프로덕션 빌드·전체 Storybook play는 실행하지 않았다. 출처: `src/app/screen-index/_components/IaStructurePage.tsx`, `src/stories/features/screen-index/IaStructurePage.stories.tsx`.

후속 요청으로 세부 메뉴별 행을 중간 분류별 한 행·쉼표 나열 셀로 압축했다. 이번 수정은 타입 검사와 변경 파일 ESLint/Prettier로 확인하며 브라우저 재검증은 수행하지 않았다.

## IA STATE 하위 행 표시 (2026-10-30)

다수 미리보기 링크를 가로로 나열하던 실제 페이지 셀에서 기본 링크만 남기고 각 미리보기를 화면 바로 아래 STATE 행으로 옮겼다. 원래 화면의 디자인·퍼블리싱 두 행과 WBS·작업 파일은 유지하며 그 다음에 상태 행을 나열한다. STATE는 부모 화면보다 한 단계 들여 쓰고 구분=상태, 화면 코드·진행 상태=-, 비고=화면 상태 미리보기로 표시한다. 자체 IA 번호·확인하지 않은 상태·일정을 생성하지 않는다. 부모 화면의 토글로 상태 행을 숨기고 펼치며 기존 상위 트리 접기와 검색 자동 확장을 따른다. 검색 중 전체 접기는 기존 규칙상 검색 일치 화면을 확장 유지한다. 상태 링크는 기존 경로와 새 창 열기·경로 복사를 유지한다. 미리보기는 개수와 빈 상태 여부에 관계없이 모두 하위 행으로 표시한다. 같은 화면의 STATE 행들은 비고 셀을 행 수만큼 rowSpan으로 합쳐 화면 상태 미리보기를 한 번만 표시한다. 병합은 다른 화면이나 부모의 작업 파일 행까지 확장하지 않는다.

검증: 앱 SUPPORT 필터에서 문의 등록 7개 STATE와 7열 정렬, 부모의 기본 링크만 노출됨, 부모 접기 시 0개·Enter 재확장 시 7개, 첨부 형식 오류 검색을 확인했다. 문의 목록 기본 링크가 preview-list이고 STATE 없음 링크가 /support/inquiries인지, 부모 접기 시 없음 행이 숨겨지는지 DOM으로 확인했다. 타입 검사·변경 파일 ESLint/Prettier와 기존 preview 링크 테스트 3개를 통과했다. 첫 타입 검사 중 다른 채팅의 임시 entry-verification-temp 파일이 제거되어 실패했고 재실행은 통과했다. 이번 변경에 대해 프로덕션 빌드와 Storybook 재검증은 수행하지 않았다. 출처는 `src/app/screen-index/_components/IaStructurePage.tsx`, `src/app/screen-index/screenConnections.ts`다.

후속 공통 규칙 적용으로 기존 빈 목록·검색 결과 없음 등 고정 빈 상태 연결을 isEmpty=true로 표시하고, 단일 빈 상태도 STATE로 분리했다. STATE 묶음의 비고 rowSpan 변경은 타입·lint/format 및 기존 preview 링크 테스트로 확인하며 해당 병합의 브라우저 재검증은 수행하지 않았다.

STATE 행의 링크 텍스트는 사용자 요청으로 보기로 통일했다. 상태명은 첫 열과 aria-label의 상태명 보기로 유지하고 경로·새 창 열기·복사·rowSpan은 변경하지 않는다. 변경 파일 ESLint/Prettier로 확인했으며 이번 문구 변경은 브라우저에서 재검증하지 않았다. 출처: `src/app/screen-index/_components/IaStructurePage.tsx`.

추가 요청으로 1~2개 미리보기도 모두 STATE 하위 행으로 표시하도록 통일했다. 이전 개수·isEmpty 분기와 기본 링크 셀의 미리보기 나열 코드는 제거했다. 보기 문구·접기·검색·부모 두 행과 상태 비고 rowSpan은 유지한다. 변경 파일 lint/format·타입 검사와 기존 preview 링크 테스트로 확인하며 이번 변경의 브라우저 재검증은 수행하지 않았다.

STATE 행의 구분 상태·화면 코드 -·PC/MO 상태 - 셀도 같은 화면의 상태 행 수만큼 각각 rowSpan으로 병합했다. 기존 비고 병합과 7열 정렬을 유지하며 첫 열의 상태명·보기 링크는 행별로 표시한다. 단일 상태는 rowSpan=1이고 병합은 다른 화면·부모의 두 행을 포함하지 않는다. 변경 파일 ESLint/Prettier로 확인하며 이번 병합은 브라우저에서 재검증하지 않았다. 출처: `src/app/screen-index/_components/IaStructurePage.tsx`.

런클럽 상세 IA 259의 기본 페이지 링크 `/running/run-club/yeouido-night`를 첫 STATE 신청 가능으로 이동했다. 모집 마감·신청 예정과 함께 세 상태를 하위 행에 표시하며 부모 상세의 상태 나열 비고는 screenRegistry에서 제거했다. 기본 route 없이 상태 링크만 있는 부모는 실제 페이지 셀에 -를 표시하고 독립 경로 없음으로 오해시키지 않는다. 보기 링크·비고 및 상태 셀 rowSpan·접기와 Storybook WEB/Mobile 연결, 실제 런클럽 페이지·데이터는 유지한다. 출처: `src/app/screen-index/screenConnections.ts`, `src/data/screenRegistry.ts`, `src/app/screen-index/_components/IaStructurePage.tsx`. 변경 파일 lint/format과 기존 preview 링크 테스트로 확인하며 브라우저 재검증은 수행하지 않았다.

런클럽 목록 IA 258의 기존 페이지 링크 `/running/run-club`도 STATE 목록 있음으로 이동했다. 데이터가 있는 목록은 목록 있음, 빈 화면은 빈 목록으로 짝지어 두 하위 행에서 보기 링크를 제공한다. 부모 목록의 실제 페이지 셀은 -이며 상태·비고 rowSpan·접기·경로·작업 파일·Storybook 연결과 실제 목록 구현은 유지한다. 변경 파일 ESLint/Prettier 및 기존 preview 링크 테스트로 확인하며 브라우저 재검증은 수행하지 않았다. 출처: `src/app/screen-index/screenConnections.ts`.

런클럽 목록 IA 258의 빈 상태 레이블은 후속 요청에 따라 빈 목록에서 없음으로 변경했다. STATE 목록 있음·STATE 없음의 두 하위 행과 기존 보기 링크·URL·rowSpan은 유지한다. 출처: `src/app/screen-index/screenConnections.ts`. 문구 변경은 변경 파일 lint/format으로 확인했다.

## 단일 빈 STATE와 기본 화면 짝 표시 (2026-10-30)

사용자 정정에 따라 런클럽 목록의 빈 목록 레이블을 복원했다. 요청의 의미는 빈 상태명 변경이 아니라, 빈 STATE만 한 행 있는 화면의 기본 페이지도 대응하는 STATE로 내려 두 상태를 구분하는 것이다. 기존 단일 빈 미리보기 연결 17곳에 `ScreenConnection.defaultStateLabel`을 명시했다. 목록 있음·검색 결과 있음·주문 내역 있음·조건 결과 있음·상품문의 있음처럼 표시 맥락에 맞게 직접 지정하며 런타임에 URL·레이블 문자열로 빈 상태를 추론하지 않는다.

실제 페이지 환경에서 defaultStateLabel과 기본 route가 있고 previewRoutes가 정확히 하나면 그 route를 첫 STATE로 표시하고 부모의 기본 페이지 링크를 숨긴다. canonical route 자체와 기존 빈 상태명·href·검색·Storybook 연결은 유지한다. 여러 상태가 이미 있거나 단일 상태가 오류 등 비어 있지 않은 경우는 기존 구성을 유지한다. 상품 공통 항목에도 같은 표시 규칙을 적용한다. 런클럽은 이미 명시한 목록 있음/빈 목록 상태 두 행을 유지한다. 상태명·보기 링크는 행별, 구분·코드·진행 상태·비고는 같은 화면 내 rowSpan을 유지한다.

검증: 앱에서 주문배송 조회의 부모 링크 0개와 목록 있음/빈 목록 두 STATE, 상품 목록 부모 링크 0개와 필터 URL을 유지한 조건 결과 있음/없음 두 STATE를 확인했다. 첫 상태 행의 병합은 [1,2,2,1,2,2,2]이고 두 번째 행은 상태명·보기 두 셀만 남는다. 비밀번호 재설정은 기본 링크 1개와 입력 오류/변경 완료 두 상태가 유지됨을 확인했다. 런클럽 목록 있음·빈 목록과 상세 신청 가능·모집 마감·신청 예정도 확인했다. 타입·변경 파일 ESLint/Prettier 및 기존 preview 링크 테스트 3개를 통과했다. 출처: `src/app/screen-index/screenConnections.ts`, `src/app/screen-index/_components/IaStructurePage.tsx`.

## 러닝 세션 명칭과 IA 연결 정정 (2026-10-30)

러닝 세션 목록·상세·Empty의 현재 URL은 `/running/running-session` 아래이며 관련 RunClub 심볼·폴더를 RunningSession으로 변경했다. `/mypage/event-entries`는 유지한다. GNB Featured > Running Session과 IA 155가 목록을 연결한다. IA 158은 원본 Partnerships > UTMB의 메뉴만 유지하며 페이지·스토리·파일 연결 없이 디자인 미수급·퍼블리싱 대기다. IA 258·259는 기존 상태 확인 행으로 유지한다. 이전 run-club URL의 redirect는 추가하지 않는다. 앞선 IA 158 러닝 세션 연결 설명은 이 결정으로 대체하며 원본 계보·과거 검증 기록은 보존한다. 현재 출처는 src/data/megaMenu.ts, src/data/screenRegistry.ts, src/app/screen-index/screenConnections.ts 및 running-session 구현·Context다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 매장 찾기 정보 목록 정리 (2026-10-30)

`/support/store`는 지역 탭·길 찾기·지도와 열림 상태를 제거하고 서울·경기 순서의 단일 예시 목록을 표시한다. 매장명·주소·전화번호·제공된 영업시간만 유지하며 데이터는 최종 미확정 fixture다. 인천 탭으로 Empty를 확인한다는 종전 안내는 폐기하고 별도 Empty URL은 만들지 않는다. 기존 매장 IA와 경로를 유지한다. 출처: src/app/support/store/page.tsx, _components/StoreContent.tsx, store.data.ts 및 관련 표시 타입. 최종 디자인 승인은 별도다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 상품 목록 품절 표시 예시 (2026-10-30)

`/products/preview-sold-out`은 정상·품절이 섞인 고정 목록을 표시한다. ProductCard.soldOut은 기본 false인 표시 옵션이며 Product.listingSoldOut을 목록 소유자가 전달한다. 사이즈 재고나 ID에서 판정하지 않는다. 검정 50% dim과 중앙 흰색 Sold Out은 변경 가능한 예시 디자인이다. 상품명·가격·상세 링크와 기본 카드 사용처는 유지한다. 상품 목록 원본 IA의 공통 preview 링크와 진입 파일을 등록한다. 상세 전체 품절·리뷰 Empty·요청 오류 preview는 추가하지 않는다. 출처: src/components/common/molecules/ProductCard/ProductCard.tsx, src/components/catalog/ProductListingPage.tsx, src/mocks/products.ts, src/app/products/preview-sold-out 및 screenConnections.ts. 최종 디자인 승인은 추후 별도다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 환불계좌와 기획전 목업 제거 (2026-10-30)

환불계좌 기능이 없다는 사용자 확인에 따라 /mypage/refund-account와 Storybook 경로 등록·import 및 문의의 환불계좌 등록 안내를 삭제했다. 원 결제수단 환불 계약은 유지한다. 기획·디자인 미수급인 /collection/[id] 목업과 제목 매핑을 삭제하고 전용 진입 예시·라우트 검사 기대값을 정리했다. IA 167은 삭제하지 않고 디자인 미수급·대기·연결 없음으로 유지한다. 상품 목록 collection 필터는 보존한다. 상품 상세 리뷰 영역은 외부 리뷰 API 연결 대기이며 별도 Empty를 만들지 않는다. 신규 접근·요청 오류 화면은 범위 제외다. 최종 PC/MO 시각 승인은 후속 작업이다. 출처: 삭제한 두 page.tsx, MyPageRoutePreview.tsx, MyPageRouteStory.tsx, InquiryCautions.tsx, tests/app-router.test.mjs와 screenRegistry.ts. UTMB 비고에서 러닝 세션 연결 설명 문장도 사용자 요청대로 제거했다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## IA 탐색 도구 반응형과 고정 배치 (2026-10-30)

사용자 후속 브라우저 지시에 따라 screen-index의 현황 카드·NAV·검색/필터를 단일 sticky 영역(top 0)으로 묶었다. NAV는 auto-fit으로 가용 폭에 따라 열 수가 변한다. 도구 영역은 최대 60dvh와 내부 세로 스크롤로 작은 화면에서 검색/필터 접근을 보존한다. 대분류의 화면 코드 셀은 실제 페이지 열까지 colSpan=2로 합치며 대분류에는 페이지 링크를 표시하지 않는다. 상품 공통 대분류에도 같은 규칙을 적용한다. D3 Running Session(155)의 페이지 버튼은 사용자 요청으로 제거하고 하위 목록·상세 상태 링크와 GNB는 유지한다. screenReviewNotes는 화면 비고와 검색에서 제외하고 원본 IA note는 보존한다. 기존 검수 데이터와 진행 상태 자체는 변경하지 않는다. 출처: src/app/screen-index/_components/IaStructurePage.tsx, screenConnections.ts, storybookLinks.ts, tests/preview-links.test.mjs. 브라우저 1782/1280/768/375px에서 sticky top=0·문서 가로 넘침 없음과 가변 열을 확인했고 최종 모바일 최소 열 폭은 120px로 보완했다. 최종 디자인 대조·승인은 수행하지 않는다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 러닝 세션 정적 이미지 경로 수정 (2026-10-30)

경로·심볼 이전 시 코드의 /images/running-session 주소와 실제 public/images/run-club 폴더가 어긋나 이미지가 로드되지 않는 누락을 사용자 브라우저 지적으로 확인했다. 카드 8개·상세 2개 원본 이미지를 public/images/running-session으로 이동하여 주소와 일치시켰다. 이미지 내용은 수정하지 않았다. 표시 텍스트·런타임 오류 검사만으로 이미지 로딩 성공을 판단하지 않으며 이미지 파일 존재와 브라우저 naturalWidth를 별도로 검증한다. 출처: public/images/running-session, src/components/running-session/runningSession.data.ts, tests/running-session-assets.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 러닝 세션 배지 명칭 누락 보완 (2026-10-30)

이 채팅의 경로·심볼 이전에서 발생한 Badge·Storybook·타입 검사의 명칭 변경을 기준 스냅샷과 편집 기록으로 확인하여 함께 반영했다. Badge.runningSessionCategory와 runningSessionBadge로 통일하고 기존 runClubCategory 명칭을 대체한다. Road/Trail 라벨·스타일과 다른 Badge 모드의 배타적 타입 계약은 유지한다. 앞선 작업 보고에서 다른 작업으로 분류했던 배지 3개 파일은 이 채팅의 수정이었으며 누락분을 별도 커밋으로 보완한다. 출처: src/components/common/atoms/Badge.tsx, src/stories/components/common/atoms/Badge/Badge.stories.tsx, src/types/type-tests/Badge.type-test.tsx와 작업 전 스냅샷.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 공통 D2 국가선택 인계 연결 (2026-10-30)

국가선택(내부 IA 267)은 공통 > D2에 기존 /locales와 PC/MO 스토리를 연결한다. 사용자 직접 확인에 따라 디자인 미해당(not-applicable)·퍼블리싱 완료(ready)를 PC/MO 각각 지정한다. ScreenProgress의 디자인 union과 상태 라벨·필터에 미해당을 추가한다. 기존 미수급·확인 전·퍼블리싱 상태는 유지한다. 출처: src/app/screen-index/storybookLinks.ts, _components/IaStructurePage.tsx와 tests/preview-links.test.mjs. 타입 검사·관련 Node 테스트 16개를 통과했다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 비대상 마이페이지 세 화면 삭제 (2026-10-30)

사용자 확정으로 /mypage/member-activity(멤버십 활동), /mypage/payment-methods(결제수단 관리), /mypage/referral(친구추천) 화면을 삭제했다. 친구추천 전용 ReferralContent·MetricGrid 스토리·route-preview 어댑터·타입 선언과 마이페이지 스토리 등록, 결제수단 전용 바인딩 스토리, route manifest 기대값을 정리했다. MetricGrid는 삭제 대상 화면과 전용 스토리 외 사용처가 없음을 확인했다. 실제 주문서 결제수단 선택·주문/환불 계약·대시보드·등급 화면은 유지한다. MyPageDataContext의 기존 외부 타입 필드는 호환을 위해 유지하되 삭제된 화면에 연결하라는 주석을 정정했다. 국가선택은 공통 D2 인계 대상으로 유지하며 이에 따라 앞선 결제수단·멤버십 활동·친구추천 IA/범위 미확정 항목은 모두 삭제 결정으로 종결한다. 출처: 삭제한 세 page.tsx와 친구추천 전용 구현/스토리/타입, src/stories/features/mypage/MyPageRoutePreview.tsx, MyPageRouteStory.tsx, src/stories/features/binding/RemainingBinding.stories.tsx, src/context/MyPageDataContext.ts와 tests/app-router.test.mjs. 그래프는 정식 screen-files 명령으로 재생성한다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 회원등급 시안 적용 (2026-10-30)

디자인 출처: [회원등급 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1563-33124), PC `1563:33480`, MO `1643:17449`의 구조·스타일을 확인했다. 디자인 시스템 파일 `0dCBZJvU7aacxImQTV843M` 접근도 확인했으며 화면별 override를 우선했다.

- 공통 프레임의 PC 844px 본문을 유지한다. 상단 RUNNER 36px/900, PC 배지 63×72px, 등급 안내 28px/900, PC 등급 행의 56px gap·40px 세로 패딩을 적용했다.
- 배지는 ELITE 원형 `#009DFF`, ADVANCED 오각형 `#E1FF04`, RUNNER 육각형 `#E8EDF3` 바탕에 검정 이니셜이다. PC ELITE/ADVANCED 너비 72px, MO 48px, MO RUNNER 42×48px이다. MO 등급명은 22px/900이다.
- PC는 별도 진행률·구매금액 카드(240×133px)와 가로 등급 행, 2열 공통 혜택을 표시한다. MO는 한 줄 구매금액, 흰 바탕 테두리의 세로 등급 목록, `#F7F7F9` 공통 혜택을 사용한다. 본문에 중복되던 모바일 16px 패딩과 시안에 없는 정책 안내·컬러 배경을 제거했다.
- 시안의 PC 구매금액 258,000원/진행금액 524,000·880,000원, MO 구매금액 182,500원은 독립 fixture다. RUNNER의 PC 최대금액 700,000원·반품쿠폰 3장과 MO 300,000원·1장도 각 프레임대로 분리했다. 확정 서비스 정책으로 해석하지 않으며 운영 정책 통일은 연결 소유자의 확인이 필요하다.
- 공통 혜택은 신규 가입 10%, 첫 구매 1만원, 생일 1만원, 카카오 친구 5,000원과 지급/유효기간 설명으로 교체했다. 기존 overview Context와 실패/재시도 UI를 유지하며 optional 진행금액 문자열을 추가했다. 상세 계약은 [상태 기록](state.md#회원등급-표시-데이터-2026-10-30)을 참고한다.

검증: PC 1920px 본문 844px, MO 375px·390px의 표시와 가로 넘침 없음, 실제 RUNNER 36px/900·MO 등급명 22px/900·공통 제목 20px/600을 확인했다. CDP의 실제 글리프는 HOKA custom font와 Pretendard Regular/Bold이며, HOKA 내부 이름 `.`은 로드된 TheFutureHOKA Black WOFF2 face와 연결해 확인했다. 런타임 배너(50px)와 Figma의 모바일 status bar(24px), 브라우저 scrollbar 유무를 구분했다. 연결 Storybook에서 외부 이름/금액, null+pending, 오류·재시도 버튼, 늦은 item 교체 후 ELITE/987,654원/81% 갱신과 이전 금액·오류 제거를 확인했다. 재시도 버튼은 Storybook spy이며 실제 API 성공 검증이 아니다. Next·Storybook production build, typecheck, Panda, 변경 파일 ESLint/Prettier와 screen-files/screen-progress 기존 검사 11개가 통과했다. 전체 lint는 비대상 FindAccountContent.css·signup/complete.Stack 미사용 import 2건으로 실패했다. Storybook에는 기존 의존성 use client directive·chunk 크기 경고가 남는다. PC 공통 메뉴의 별도 검수 사유는 유지하고 본문 차이만 해결한 것으로 IA 비고를 갱신했다.

추가 확인: 빌드된 Storybook의 MO 375px에서 등급 목록 x=16px·너비=343px, document scrollWidth=375px를 확인했다. MO 고정 스토리를 1600px로 늘려도 본문 sidebar 숨김·등급 세로 배치가 유지됐고 WEB 고정 스토리를 375px로 줄여도 sidebar 표시·가로 배치가 유지됐다.

## 관심상품 Figma 적용 (2026-10-30)

출처: [관심상품 섹션 1978:74225](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1978-74225)의 PC 목록 1978:75855·빈 목록 1978:78699, MO 목록 1978:74226·빈 목록 1978:74245. `MyPageProductHistory`의 wishlist 분기에만 제목·그리드·빈 상태·안내문을 적용한다. `/mypage/wishlist`와 `/mypage/wishlist/preview-empty`, IA 182 연결과 기존 histories 바인딩·최근 본 상품/재입고 기본값은 유지한다.

- PC: 본문 844px, H6 36px/900·하단 40px/2px 선, 제목 다음 32px, 이미지 260px 3열·좌우 16px·가로 16px/세로 48px.
- MO: H5 22px/900·좌우 16px, 카드 영역 전체 폭 2열·가로 8px/세로 40px. 375px viewport에서 이미지 183.5px. 안내문은 12px·상단 16px/1px 선이며 목록에서는 32px 뒤에 표시하고 MO 빈 목록에서는 숨긴다.
- 빈 문구는 마침표를 포함한 14px 본문이며 PC 세로 240px, MO 96px padding을 둔다.
- 공통 `ProductCard.variant=history`와 `ProductOptionList.layout=history`는 PC/MO의 색상 이미지(76px/34px), 카드 간격 10px, 18px 관심 아이콘과 PC 163.5px 상세 영역을 소유한다. listing/showcase 및 기존 옵션 목록 모드는 유지한다. `activityLabels`는 준비된 표시 라벨이며 요청/재고/가격 결정을 수행하지 않는다.
- 후속 사용자 요청으로 `wishlistMobilePreview`에 모바일 Best(브랜드 파랑)·정상가 280,000원 취소선·20%·판매가 240,000원을 명시했다. 시안의 20%는 금액에서 재계산하지 않고 기존 ProductCard.discountLabel로 전달하는 미연결 fixture 표시값이다. PC New·240,000원과 빈 목록은 유지한다. binding.items가 있으면 실제 상품을 표시하고 fixture 할인율을 전달하지 않는다. 실제 조회/찜 변경은 기존 MyPageDataContext.histories.wishlist 소유권이며 새 API를 구현하지 않았다.

브라우저에서 두 URL의 PC 1920px·MO 375px 직접 진입과 reload, 이미지 로딩 후 화면 및 계산 스타일을 확인했다. 목록의 PC 844px/260px·MO 183.5px, 열 간격·빈 문구와 MO 안내문 숨김을 확인했다. 공통 홍보 배너(50px)는 시안에 없지만 기존 정책에 따라 유지한다. Panda 생성·TypeScript·Storybook production build와 기존 라우트/preview 검사 7개를 통과했다. 전체 lint는 비대상 FindAccountContent의 css·signup/complete의 Stack 미사용 import가 남아 실패했으며, 동시 편집 중 발생한 공용 파일 문법/정렬 오류는 최신 파일의 타입 검사·변경 파일 ESLint/Prettier로 재검사해 통과했다. 관심상품 토글로 6→5개가 되는 기존 동작, reload 후 6개, 안내문 1회 렌더링과 일반 /products 카드의 listing 모드를 확인했다. 제목의 실제 렌더 폰트는 Pretendard-Black(custom font, 4글리프)이다. Storybook의 기존 module-level directive·번들/플러그인 타이밍 경고는 남아 있다.

최종 Next production build는 컴파일·TypeScript·119개 정적 페이지 생성을 통과했으며 두 위시리스트 URL이 포함됐다. 마지막 변경 파일 ESLint/Prettier와 git diff --check를 통과했다. Storybook 빌드 후 변경한 안내문 footer의 단일 표시·간격은 브라우저에서 재확인했고 최종 Next 빌드에도 포함됐다. 브라우저 작업 중 reload 한 번은 15초 제한을 넘었으나 현재 화면을 재관찰한 뒤 정상 화면/폰트와 기본 카드 확인을 완료했다.

## 재입고 알림 Figma 화면 적용 (2026-10-30)

출처: [재입고 알림 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2025-152235). PC 목록 `2043:58313`, PC 빈 상태 `2063:70550`, 모바일 목록 `2025:152236`, 모바일 빈 상태 `2025:152259`를 기준으로 한다. 작업 트리 출처는 `src/app/mypage/_components/MyPageProductHistory.tsx`, `src/context/MyPageDataContext.ts`, `src/stories/features/mypage/MyPage.RestockAlerts.Web.stories.tsx`, `src/app/screen-index/screenConnections.ts`다.

- 기존 `MyPageFrame`의 844px 본문을 유지하고 재입고 분기에서 제목 PC 36px/MO 22px, 표 열 544/150/150px, 헤더 상단 2px·하단 1px, 행 padding PC 32px/MO 24px, 이미지 PC 96px/MO 64px를 적용했다.
- PC 미연결 목록은 Men's / Speedgoat 7 GTX, 2026.10.31, 알림대기·발송완료다. MO는 클리프톤 9, 2026.05.22, 두 행 모두 알림대기로 시안 차이를 `restockPreview`에 명시한다. 실제 연결 항목에는 fixture 이름·날짜·상태를 섞지 않는다.
- 빈 상태는 마침표 포함 문구, PC 16px·상하 240px, MO 14px·상하 96px이다. MO 빈 상태에서는 제목을 숨긴다. 안내는 12px이며 PC 목록에는 시안 원문의 최근 본 상품 안내를 보존하고, MO 목록/PC·MO 빈 상태에는 재입고 안내를 표시한다.
- WEB Storybook에 기본·빈 목록·데이터 교체/취소 응답 확인을 추가하고 IA 184의 WEB 연결을 등록했다. 기존 Mobile stories와 두 route는 유지한다. 공통 헤더·배너·footer와 관심상품/최근 본 상품의 별도 변경은 이번 재입고 수정의 대상이 아니다.

## 배송지 관리 Figma 적용 (2026-10-30)

디자인 출처: [배송지 관리 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1978-60309). MO 목록 `1978:60310`·빈 목록 `1978:60415`·추가 `1978:60351`·수정 `1978:60374`, PC 목록 `1978:61923`·빈 목록 `1978:62651`·추가 `1978:63058`·수정 `1978:73542`를 구조·스타일로 확인했다. 디자인 시스템 파일의 접근도 별도로 확인했다. PC 수정 프레임은 원본 프레임명에 '추가'가 있지만 실제 본문 '배송지 수정'과 채워진 입력 상태를 기준으로 연결했다.

- 기존 MyPageFrame의 PC 844px 본문과 MO 좌우 16px을 재사용하며 배송지 내부의 중복 패딩을 제거했다. PC 제목은 목록/빈 목록 '회원정보', 편집 '배송지 추가/수정', 36px/900과 아래 40px 여백·2px 검정 선이다. MO는 목록 제목을 감추고 폼 제목 22px/900을 표시한다.
- PC 목록은 배송지명 22px/900·이름/내용 32px 간격, 전화번호와 한 줄 우편번호/주소는 16px이다. 오른쪽 40px 높이의 수정/삭제 버튼과 가운데 180×48px 추가 버튼을 사용한다. MO 배송지명은 20px/600, 정보는 14px, 우편번호/주소와 관리 링크를 세로로 배치한다. 기본 배송지 배지는 사각 테두리와 2px 반경, PC 14px/MO 12px이다.
- PC 편집 필드는 500px 중앙 정렬, 필드 간격 16px, 체크박스까지 24px, 액션까지 48px이다. MO 필드는 가용 전체 폭이고 액션까지 24px이다. 우편번호/검색은 기존 AddressFields.boxed의 가운데 정렬·24px 간격을 사용한다. 저장/수정 버튼은 48px 높이이며 PC 수정은 180px 두 개, MO는 같은 너비로 나눈다. 새 화면 PC 버튼은 시안의 '배송지 추가', MO는 '저장'을 사용한다.
- 빈 목록은 안내 전문을 PC 16px·상하 120px, MO 14px·상하 96px로 표시한다. 수정 preview의 직장·전화번호·우편번호·기본 배송지 체크는 별도 표시 fixture이며 운영 주소를 판정하는 조건으로 쓰지 않는다.
- 변경은 AddressManagement와 AddressStatePreview에 제한했다. 실제 목록·save/remove의 MyPageDataContext 계약, pending/error와 입력 소유권, 주소 검색의 수동 미연결 UI는 유지했다. 기존 AddressResponse 스토리의 삭제 버튼 탐색을 PC '삭제하기'/MO '삭제' 모두에 맞췄다. 공통 Button·AddressFields·MyPageFrame·플랫폼 및 폰트 정의는 수정하지 않았다.

작성: codex/gpt-6, 2026-10-30T08:31:03Z. 출처는 위 Figma 프레임과 working_tree_sources의 배송지 컴포넌트, src/stories/features/binding/Binding.stories.tsx의 작업 트리다. 기존 source_revision과 신뢰 메타데이터를 보존한다.

배송지 검증(2026-10-30, codex/gpt-6): Next production build·Storybook production build·`tsc --noEmit`·Panda 생성·변경 TSX ESLint/Prettier·기존 app-router/preview-links 테스트 7개를 통과했다. 1920px/375px에서 네 경로를 직접 열어 PC 가로/MO 세로 목록, 빈 안내, 새 폼·채워진 수정 폼과 가로 넘침 없음을 확인했다. PC 500px 폼, 180×48px 저장 액션과 180px 두 개 수정 액션, MO 48px 전체 폭 액션을 실측했다. 375px 환경의 세로 스크롤바가 15px을 차지해 본문은 clientWidth 360px에서 좌우 16px을 제외한 328px이었다. 공통 홍보 배너 50px과 Figma의 iPhone 상태바 24px은 본문 위치 비교에서 구분했다. 제목/입력 글리프에 실제 사용된 웹폰트를 CDP로 확인해 Pretendard Black/Regular와 연결했다.

주소 팝업을 연 상태로 375→1920px 전환 후에도 새 수신인·우편번호 98765·주소·상세주소가 보존됐다. 체크박스 변경, Escape 닫기와 검색 버튼 포커스 복귀를 확인했다. 명시적 MO Storybook은 1600px에서도 세로 목록을 유지했다. 기존 AddressResponse play의 비fixture ID 973 조회 도착·삭제 실패/재시도 시나리오가 실행된 뒤 빈 목록·닫힌 모달·표시 오류 없음 상태를 확인했다. 전체 lint는 비대상 FindAccountContent의 css, signup/complete의 Stack 미사용 import 두 건으로 실패했다. Storybook 재검사 중 임시 출력 폴더 복사의 EEXIST는 새 출력 위치 재실행으로 해소했고, 최초 Next 빌드의 동시 실행 잠금도 후속 빌드에서 해소됐다. 실제 서버 주소 조회·검색 제공자·저장/삭제 API는 검증하지 않았다. 공통 헤더·사이드바의 기존 표현과 현재 폼의 native 필수/disabled 계약은 유지했다.

모바일 배지·가격 후속 검증: 375px 브라우저에서 6개 카드 모두 Best·280,000원(line-through)·20%·240,000원을 표시하고 가로 넘침이 없음을 확인했다. 1920px 전환 후 New·240,000원/취소선 없음과 preview-empty의 카드 0개를 확인했다. 변경 파일 ESLint/Prettier와 TypeScript가 통과했다. 이 후속은 기존 표시 props에 fixture를 연결한 변경으로 Next/Storybook 빌드는 다시 실행하지 않았다.

## 회원정보 조회·수정 Figma 적용 (2026-10-30)

디자인 출처는 [회원정보 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1813-89280)이며 PC 조회 1813:90122·수정 1837:93659, 모바일 조회 1813:89281·수정 1813:89337을 읽었다. 기본 URL `/mypage/profile`과 고정 수정 `/mypage/profile/preview-edit`에 적용했다.

- 기존 MyPageFrame의 PC 844px 본문을 재사용한다. 조회는 178px 라벨 열과 48px 행 간격, 모바일은 라벨/값 12px·항목 24px 간격이다. 제목은 Pretendard PC 36px/900·모바일 22px/900이고 수신 동의 제목은 PC 22px/900·모바일 16px/600이다.
- 수정은 286px 기본정보·58px 간격·500px 폼의 PC 2열, 모바일 1열이다. 공통 AddressFields에 detailLayout='columns'를 추가해 PC 주소/상세주소를 2열로 표시하며 기본 stack의 기존 DOM·배치는 유지한다. 취소/저장은 PC 각 180px·48px 높이·8px 간격, 모바일은 가용 폭을 사용한다.
- 수정 preview에도 제목과 기본정보 fixture를 함께 표시한다. 인라인 비밀번호·재입력과 기존 보기 버튼을 사용하며 인증·주소 검색·수신 라디오의 기존 책임을 유지한다. PC 탈퇴 안내는 기본정보 아래, 모바일은 저장 버튼 아래다. 기존 기본 조회 fixture와 공통 배너·헤더·footer는 보존하므로 원본 화면의 로그인/마스킹 예시와 차이가 있다.

검증: 변경 범위 ESLint, 전체 타입 검사, Panda 생성, Next.js production build와 Storybook build를 통과했다. 실제 라우트를 PC와 375px iframe의 독립 모바일 viewport에서 열어 제목 36/22px, PC 본문 844px·폼 500px, 모바일 1열과 가로 넘침 없음을 확인했다(375px 프레임의 scrollbar를 제외한 clientWidth 360px). 모바일에서 이메일 입력·naver.com 선택 후 도메인 자동 입력/disabled, 수신 선택, 주소 모달 열기·03000/서울시 종로구 적용을 확인했다. PC 제목의 실제 글리프 폰트는 CSS 프로토콜에서 Pretendard Black(커스텀 폰트)으로 확인했다. 구분선은 시안 #E9EAEB에 대응하는 black.20을 사용한다. 실제 계정 API는 검증하지 않았다. 기존 모바일 주소·비밀번호 stories를 새 표현에 맞췄고 별도 저장 연결 검증 story를 추가했다.

검증 (2026-10-30, Codex): 두 route의 PC/MO 목록·빈 상태를 브라우저에서 확인했다. 본문 844px, PC 제목 36px/썸네일 96px, MO 제목 22px/썸네일 64px, MO 빈 영역 210.19px(상하 96px + 본문 18.2px)을 측정했다. PC 제목의 실제 glyph font는 Pretendard-Black이었다. 375px 검증 환경은 세로 scrollbar로 clientWidth=360px이므로 MO 본문은 328px이며 가로 넘침은 없었다. 공통 홍보 배너·header 차이는 유지했다. WEB 연결 story에서 초기 pending이 완료된 Empty로 보이지 않음, 늦은 데이터 공급·신청 ID 교체, 취소 pending 중 확인 disabled, 실패 후 행/모달 유지, 재시도 성공 후 해당 행 제거·모달 닫기·빈 상태를 확인했다. API 호출 검증은 아니며 story의 수동 응답이다.

변경 파일 lint, TypeScript, Panda 생성, Next 프로덕션 빌드, Storybook 빌드는 통과했다. Next 빌드는 첫 실행 시 다른 build 잠금으로 중단됐고 종료 후 재실행은 성공했다. 전체 lint는 검사 시점 범위 밖 `src/app/login/find-account/_components/FindAccountContent.tsx`의 css 및 `src/app/signup/complete/page.tsx`의 Stack 미사용 import 2건으로 실패했다. 이번 변경에서 해당 파일을 수정하지 않았다.

기존 개발 Storybook의 명시적 Mobile 모드에서도 썸네일 64px 두 행과 제목 22px/900을 확인했다. 별도 정적 Storybook 확인 서버에서는 기존 Mobile scenario 묶음의 동적 import 로딩이 실패해 개발 Storybook으로 해당 모드를 검증했다. WEB 연결 story는 정적 빌드에서 검증했다.

회원정보 변경의 최종 재검사에서는 관련 ESLint·Prettier·Panda·작업 트리 OKF 검사를 통과했다. 전체 타입 검사는 앞선 실행에서 통과했으나, 마지막 재실행 시 동시에 수정 중인 비대상 `src/app/mypage/coupons/_components/CouponManagement.tsx:70`의 Stack as=form/noValidate 타입 오류 한 건으로 실패했다. 해당 파일은 이번 변경에서 수정하지 않았다.

저장 연결 story의 실제 브라우저 play도 통과했다. member-api-827의 늦은 원본 데이터 반영, 대기 중 저장 비활성화, 실패 후 runner 이메일 초안 보존, 재시도 성공, changePassword 1회와 전체 프로필 payload를 검증했다. 모달이 배경 폼을 숨기는 동안의 비활성화 검사는 hidden 역할 조회를 명시한다.

후속 전체 타입 재검사는 비대상 src/stories/features/binding/RemainingBinding.stories.tsx:311의 getByRole 옵션 exact 타입 오류로 실패했다. 이번 회원정보 관련 파일의 타입 오류는 보고되지 않았으며, 다른 채팅의 해당 변경은 유지했다.

커밋 선별 검증: 현재 HEAD에 이 채팅의 재입고 변경만 적용한 저장소 밖 임시 사본에서 TypeScript와 관련 4개 소스 ESLint를 통과했다. 위 Next/Storybook 빌드·브라우저 검증은 당시 공유 작업 트리 기준이며 선별 커밋 자체의 빌드를 재실행한 기록과 구분한다.

커밋 선별 검증: 다른 채팅의 미커밋 변경을 제외하고 현재 HEAD에 이 채팅의 첫 커밋 대상만 반영한 저장소 밖 임시 사본에서 전체 TypeScript와 관련 소스 5개의 ESLint를 통과했다. 앞서 수행한 PC/MO 브라우저·Next/Storybook 빌드는 공유 작업 트리 기준이다.

저장 연결 스토리의 선별 검증: 첫 커밋 대상과 이번 스토리만 반영한 동일 임시 사본에서 전체 TypeScript 및 추가 스토리의 ESLint를 통과했다. 다른 채팅의 미커밋 소스는 포함하지 않았다.

## 쿠폰 Figma 적용 (2026-10-30)

디자인 출처는 [쿠폰 섹션 1716:80655](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1716-80655)의 MO 일반 1716:80656·임직원 1716:80770, PC 일반 1716:81489·임직원 1813:88657 및 등록 완료 모달 1716:80896이다. 본문과 카드 하위 노드를 읽고 MO 프레임 이미지도 확인했다. 구현 출처는 위 working_tree_sources의 쿠폰 구현·스토리와 사용자 제공 SVG다.

- 기존 MyPageFrame의 PC 844px 본문·MO 좌우 16px를 재사용하고 중복 패딩을 제거했다. 등록 제목은 PC 36px/900·MO 22px/900, 내역 제목은 PC 28px/900·MO 22px/900이다. 등록/내역 간격은 PC 56px·MO 40px다.
- 등록 영역은 PC #F7F7F9·상하 32px·입력 필드 590px·버튼 180×48px, MO 투명 배경·가용 폭 입력/48px 버튼이다. 등록 버튼은 빈 입력에서도 표시한다. 설명은 PC에서 두 줄로 나누고 MO에서는 자연스럽게 줄바꿈한다.
- 쿠폰은 public/images/mypage/coupon.svg를 장식 배경으로 사용한다. PC 2열·가로 414px·최소 높이 195px, MO 1열·375px 프레임 기준 가로 343px·최소 높이 170px, 카드 간격 16px이다. 긴 외부 표시 데이터는 높이가 늘 수 있다. 카드 제목은 PC 22px/900·MO 20px/600, 상세보기 12px, 금액 숫자는 기존 공통 타이포 결정대로 HOKA 16px/500, 원 단위는 Pretendard 16px/600이다. Figma의 숫자 700과 기존 승인 공통 500의 차이는 공통 규칙을 유지했다.
- 일반 회원 fixture에는 임직원 영역을 노출하지 않는다. 명시적 employee 스토리 또는 MyPageDataContext.coupons.employeeCoupons가 있을 때만 표시한다. 실제 자격·발급 상태 판정은 연결 소유자의 책임이다. 기존 외부 목록·totalCount/hasMore/query/loadMore/register 계약을 유지하며 미연결 등록은 성공으로 전환하지 않는다.
- 62건·최초 5건 표시와 기존 더보기 계산을 유지해 기본 counter는 1/13이다. 시안에 함께 표기된 62건·1/10을 새 페이지 크기 정책으로 해석하지 않았다. 카드명·일시·금액은 시안 fixture로 갱신했으며 운영 데이터에는 적용하지 않는다.

검증: PC 1920px에서 본문 844px·카드 414px·등록 영역 844×196px, MO 375px에서 등록 버튼 높이 48px·카드 높이 170px를 실측했다. Windows 일반 스크롤바 15px 때문에 실제 clientWidth 360px·카드 328px이며 가용 폭에서 좌우 16px를 유지한다. 앱 공통 배너·헤더와 스크롤바는 디자인 프레임과 구분했다. 실제 글리프는 등록 제목 Pretendard Black·카드 제목 Pretendard SemiBold·금액 숫자 custom font를 확인했다. PC/MO 빈 목록·오류·완료·상세 직접 URL, 종류 선택·더보기 5→10건과 상세 모달 열기/닫기, 기존 CouponRetry 스토리의 실패 후 입력 보존·재시도 성공을 확인했다. 실제 API는 이번 작업에서 연결하지 않았다.

추가 검증: 금액 숫자의 내부 폰트 이름은 `.`로 보고되지만 실제 로드 face `hoka` 500과 Next가 생성한 `TheFutureHOKA_Medium.*.woff2` 및 layout의 TheFutureHOKA-Medium.woff2를 연결해 확인했다. 상세 모달 닫힘 후 상세보기 버튼으로 포커스가 돌아왔다. PC 임직원은 정적 Storybook 빌드에서, MO 임직원은 실행 중 Storybook에서 표시를 확인했다. 현재 Storybook dev의 시작 시 파일 목록에는 새 PC 파일이 없으므로 새 PC 항목은 dev 재시작 후 노출된다. 정적 빌드 index에는 PC/MO 네 스토리가 모두 포함되어 있다.

최종 검사: Next 빌드·Storybook 빌드·TypeScript·Panda·변경 파일 ESLint/Prettier·기존 App Router/IA 그래프 테스트 3개·okf:check 통과. 전체 ESLint는 비대상 FindAccountContent.tsx의 css와 signup/complete/page.tsx의 Stack 미사용 import 2건으로 실패했다. 다른 채팅의 소스·OKF·screenConnections/그래프 변경은 유지했으며 커밋/스테이징은 수행하지 않았다.

선별 커밋 검증: 현재 HEAD와 쿠폰 관련 스테이지만 반영한 저장소 밖 임시 사본에서 전체 TypeScript 및 관련 소스 5개 ESLint를 통과했다. 위 Next/Storybook 빌드·브라우저 검증은 공유 작업 트리에서 수행한 기록이며 선별 사본의 검사와 구분한다.

## 공통 카드와 가이드 서식 정리 (2026-10-30)

ProductCard와 MyPageProductHistory의 스타일 객체·타입·인계 주석 순서, HelpTipsGuide의 import 그룹과 바인딩 순서를 정리했다. 런타임 로직과 표시값은 유지한다. 출처는 src/components/common/molecules/ProductCard/ProductCard.tsx, src/app/mypage/_components/MyPageProductHistory.tsx, src/app/publishing-guide/_components/HelpTipsGuide.tsx 작업 트리다. 세 소스의 ESLint·Prettier 검사를 통과했다. 서식만 바뀌어 화면과 빌드는 다시 검사하지 않았다.

## 주문서 그리드 간격과 모바일 순서 (2026-11-02)

`CheckoutContent`의 2열 주문서 그리드에서 행 간격과 열 간격을 분리했다. PC는 행 40px·열 16px, 모바일은 행 16px·열 0px이다. 모바일에서 금액 요약의 안내문 다음 결제 정보가 시안처럼 가까이 이어지도록 행 간격을 조정했다. 모바일의 표시 순서를 배송지(1) → 주문상품(2) → 주문금액·할인·총 결제금액(3) → 결제 정보(4) → 결제 동의와 액션(5)로 명시했다. PC의 오른쪽 요약 영역과 기존 sticky 배치는 유지한다. 주문상품 표의 행 구분선은 각 Grid 행이 소유해 상품정보·수량·가격 칸 전체 너비로 이어진다. `OrderProductSummary`는 텍스트/이미지 요약만 담당한다. 작업 트리 출처: `src/app/checkout/_components/CheckoutForm.tsx`, `src/app/checkout/_components/CheckoutSummary.tsx`, `src/components/common/molecules/OrderProductSummary.tsx`.

검증: 변경 파일의 `git diff --check`를 통과했다. 브라우저 시각 확인과 전체 타입 검사는 수행하지 않았다.

## 주문서 금액 요약과 쿠폰 선택 Figma 반영 (2026-11-02)

Figma [PC 1985:79978](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1985-79978)와 [모바일 1985:77535](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1985-77535)의 최신 금액 요약을 반영했다. 기존 주문금액/상품 할인 행과 보유 쿠폰 조회 모달을 상품가격·쿠폰할인 행, 요약 내 쿠폰 Dropdown, 배송비, 강조된 총 결제금액 순서로 바꿨다. 할인액은 준비된 표시값을 사용하며 쿠폰 선택은 로컬 UI로 동작한다. 이 기록 뒤 주문서 제출/쿠폰 요청 연결을 제거했으며 최신 경계는 [주문서 퍼블리싱 마크업 경량화](#주문서-퍼블리싱-마크업-경량화-2026-11-02)를 따른다. 모바일/PC 레이아웃과 안내문 위치는 주문서 Grid/상위 sticky 요약 구성을 따른다.

작업 트리 출처: `src/app/checkout/_components/CheckoutDiscountSummary.tsx`, `CheckoutForm.tsx`, `CheckoutStatePreview.tsx`, `src/context/CheckoutContext.ts`, `src/stories/features/checkout/CheckoutPage.scenarios.tsx`, `src/stories/features/binding/DesignBinding.stories.tsx`. 브라우저 시각 확인·Storybook 실행·전체 타입 검사는 하지 않았다. `git diff --check` 및 OKF 검사를 수행한다.

## 주문서 쿠폰 계산과 동의 로컬 상태 제거 (2026-11-02)

이 시점에는 선택 쿠폰 할인 산식과 동의 체크 상태/필수 검증을 제거했으나, 기본 HTML 체크값과 CheckoutForm payload 제출은 유지했다. 이후 제출·검증·payload 및 쿠폰 요청 연결도 제거했으며 현재 계약은 아래 [주문서 퍼블리싱 마크업 경량화](#주문서-퍼블리싱-마크업-경량화-2026-11-02)를 따른다. 오류 스토리는 고정 표시로 유지한다.

작업 트리 출처: `src/app/checkout/_components/CheckoutForm.tsx`, `CheckoutAgreement.tsx`, `CheckoutDiscountSummary.tsx`, `CheckoutStatePreview.tsx`, `src/app/checkout/checkout-coupons.ts`. Prettier·OKF·diff 검사를 수행한다. 브라우저 시각 확인은 수행하지 않았다.

## 주문 프레임의 주문 단계 표시 제거 (2026-11-02)

장바구니·주문/결제·주문완료 화면에서 공통으로 보이던 `장바구니 > 주문/결제 > 주문완료` 단계를 제거했다. `OrderPageLayout`에서 단계 관련 props와 `StepIndicator` 렌더링을 없애고 장바구니·빈 장바구니·주문서·완료 화면의 호출부와 장바구니 스토리를 갱신했다. 제목 프레임과 화면 간격은 유지한다. 취소/반품 신청 흐름에서 쓰는 별도 `StepIndicator`는 이 변경 범위가 아니다.

작업 트리 출처: `src/components/orders/OrderPageLayout.tsx`, `src/app/cart/page.tsx`, `src/app/cart/preview-empty/page.tsx`, `src/app/checkout/_components/CheckoutLayout.tsx`, `src/stories/features/cart/CartPage.scenarios.tsx`. 코드 참조 검색, Prettier, `npm run okf:check`, `git diff --check`를 기록한다. 브라우저 시각 확인은 별도로 수행하지 않았다.

## 주문완료 PC·모바일 시안 반영 (2026-11-02)

디자인 출처는 [PC 주문완료 2033:157150](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2033-157150)과 [모바일 주문완료 2033:155834](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2033-155834)다. 두 시안에 맞춰 페이지 제목과 완료 체크 아이콘을 제거했다. 감사 문구는 20px medium, 설명은 14px이며 PC는 500px 영역과 180×48px CTA, 모바일은 가용 너비와 100% CTA를 쓴다. 모바일 CTA는 ButtonLink의 `fullWidth`로 바깥 링크와 내부 배경 프레임을 함께 늘리고 PC 너비 180px은 유지한다. 문구-CTA 간격은 32px, 완료 영역-추천상품 간격은 PC 96px·모바일 64px이다. 주문완료에서만 `OrderRecommendations`의 checkout 레이아웃을 선택해 추천 제목을 PC 36px·모바일 20px로, 카드를 PC 342.4×428.6px·5열/16px 간격, 모바일 151×189px/10px 간격으로 맞췄다. 카드 정보는 PC 16px·모바일 14px이다. 장바구니의 compact·portrait 표현은 유지한다.

작업 트리 출처: `src/app/checkout/_components/CheckoutComplete.tsx`, `CheckoutLayout.tsx`, `src/components/orders/OrderPageLayout.tsx`, `src/components/common/organisms/OrderRecommendations.tsx`. 추천 fixture와 요청/주문 데이터 연결은 변경하지 않았다. Panda CSS 생성, Prettier, `npm run okf:check`, `git diff --check`는 통과했다. TypeScript는 변경 파일 오류 없이 기존 `.next/types`의 누락 라우트와 상품 목록 PageProps 오류로 실패했다. ESLint는 환경에 `eslint-plugin-perfectionist`가 없어 실행되지 않았다. 연결된 브라우저 자동화가 시작되지 않고 로컬 서버도 요청 시점에 응답하지 않아 시각 캡처는 확인하지 못했다.

## 주문서 퍼블리싱 마크업 경량화 (2026-11-02)

CheckoutContent는 주문/배송 입력, 주문상품, 할인 요약, 결제수단, 동의와 결제 CTA를 조립한다. CheckoutForm에 있던 `noValidate`·입력 오류 초기화·busy 상태·제출 차단/검증·FormData 수집과 payload 조립·onSubmit 호출을 제거했고, 기본 주문서 페이지의 submit 요청·pending/error·완료 상태 및 장바구니 정리도 제거했다. CTA는 화면 표시용 일반 버튼이며 주문 요청을 실행하지 않는다. 결제수단·쿠폰·체크박스는 로컬 화면 상호작용만 제공한다. CheckoutContent는 표시 상품 행만 받고 금액 요약은 CheckoutDiscountSummary의 고정 화면 fixture다. CheckoutContext는 선택적 저장 배송지 표시만 제공한다. 쿠폰 선택지는 화면 fixture이며 선택이 견적이나 금액을 갱신하지 않는다. 고정 오류/완료 URL은 화면 상태 확인용으로 유지한다. 제출·검증·결제·주문 저장은 별도 프론트 연결 범위다.

Storybook의 완료 제출/쿠폰 요청 재시도 사례를 제거하고 PC·모바일에서 결제수단/동의 체크와 쿠폰 선택을 확인하는 로컬 UI 사례로 바꿨다. 현재 공유 폼은 없으므로 제출용 hidden input도 제거했다. 관련 작업 트리: `src/app/checkout/page.tsx`, `_components/CheckoutForm.tsx`, `CheckoutStatePreview.tsx`, `CheckoutShipping.tsx`, `CheckoutAgreement.tsx`, `CheckoutDiscountSummary.tsx`, `CheckoutPayment.tsx`, `src/context/CheckoutContext.ts`, `src/stories/features/checkout/`, `src/stories/features/binding/`.

`npm run screen-files`, Prettier, OKF 검사, `git diff --check`를 통과했다. 전체 타입 검사에는 이번 Checkout 변경 파일 오류 없이 기존 `.next/types` 누락 라우트와 상품 목록 PageProps 오류가 남는다. 변경 파일 ESLint는 환경에 `eslint-plugin-perfectionist`가 없어 실행되지 않았다. Storybook 브라우저와 실제 결제 동작은 확인하지 않았다.

## 장바구니 페이지 마크업 경량화 (2026-11-02)

`CartProductSection`은 준비된 상품 행 `rows`만 받고 total prop은 제거했다. 상품금액·배송비·결제예정금액은 `cartPreviewAmounts` 고정 화면 fixture로 표시하며 행 선택이나 수량과 연동해 합계를 재계산하지 않는다. `CartOrderActions`도 total prop 없이 기본 표시값을 사용하고 선택 상태 story만 `selectedPreview`로 명시한다. 목록과 전체 체크박스는 fixture 초기값에서 시작해 페이지 내 로컬 선택 상태로 동작한다. 옵션 변경 버튼은 dialog를 열지 않으며 고정 옵션 상태는 별도 preview URL에서 확인한다. 수량·관심상품 및 별도 옵션 preview의 선택은 로컬 화면 조작이다. 주문·삭제·옵션 저장은 연결하지 않는다. Storybook은 로컬 체크 선택과 고정 상태를 확인하고, 기본 페이지에서 제거한 옵션 편집 연결은 검증하지 않는다.

작업 트리 출처: `src/app/cart/page.tsx`, `_components/CartProductSection.tsx`, `_components/CartOrderActions.tsx`, `cart-preview.ts`, `src/stories/features/cart/CartPage.scenarios.tsx`. 합계 prop 및 상수 참조 검색, Prettier, OKF 검사, `git diff --check`, Cart 변경 관련 타입 진단을 확인했다. 브라우저 시각 검증은 수행하지 않았다.

## 장바구니 상단 삭제 버튼 크기 (2026-11-02)

선택상품 삭제와 품절상품 삭제 링크 버튼은 PC·모바일 모두 `size="md"`를 사용한다. 작업 트리 출처: `src/app/cart/_components/CartProductSection.tsx`.

## 디자인 상태 링크 지침 검토 (2026-11-02)

`src/app/screen-index/_components/IaStructurePage.tsx`의 기존 상태 링크 표시와 `.agents/skills/hoka-markup-handoff/SKILL.md`의 상태 인계 범위를 검토했다. 이번 작업에서 제품 화면·IA 표시 UI·Storybook·스타일을 수정하지 않았으며 기존 UI 설명에 영향은 없다.

출처: 사용자 확정 작업 범위와 위에 명시한 현재 저장소 파일. 검토 기준 HEAD: `14adcf0032c01a50ced619fb565e46a1d262f925`. 검토·기록 시점: 2026-11-02T09:21:14Z. 기존 출처·신뢰 상태는 유지하며 전체 작업 트리 재검증을 의미하지 않는다.

## 디자인 상태별 IA 직접 진입 조사 (2026-11-02)

[누락 대응표](routing.md#디자인-상태별-ia-링크-조사-2026-11-02)에 디자인 상태 14개의 직접 링크 누락과 만료 팝업 초기 표시 불일치 1개를 기록했다. 기존 탭·도움말·모달 컴포넌트가 있다는 사실과 URL로 해당 상태를 바로 여는 계약은 구분한다. 제품 UI·스타일·Storybook은 수정하지 않았다. 출처: 사용자 지정 디자인, 기존 IA 링크 표시와 대응 화면 소스. 검토·기록: codex/gpt-6, 2026-11-02T09:31:43Z.

## 전체 화면 퍼블리싱 인계 (2026-11-02)

정상/빈 목록/오류/완료 표현은 기존 StatePreview와 표현 컴포넌트를 공유한다. CartHeading은 ContentHeader 직접 사용으로 통합했다. 장바구니와 러닝 상세의 여러 라우트가 공유하는 조합은 기존 _components 소유자에 두어 page 간 import를 없앴다. 주문 금액·할인 라벨·주문서 row.amount는 명시된 fixture 표시값을 사용하고 수량/쿠폰 선택으로 다시 계산하지 않는다. 프로필·주소·리뷰·문의의 저장/삭제/제출 버튼은 완료 화면으로 이동하거나 목록을 변경하지 않는다. 파일 선택/삭제는 로컬 첨부 미리보기만 바꾸며 size/type/count 오류는 별도 고정 URL로 표시한다. 최소 조작과 모달/포커스/의미 구조는 유지한다.

[전체 화면 인계표](../development/markup-handoff.md)는 기본/상태 URL, IA, 기존 표현 근거와 실제 검사 범위를 연결한다.

출처: 현재 작업 트리의 위 구현과 대응 stories. 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`; 검토·기록: codex/gpt-6, 2026-11-02T09:44:32.550Z. 기존 출처와 draft 신뢰 상태는 유지한다.

## 디자인 상태 직접 링크 구현 (2026-11-02)

[상태별 URL](routing.md#디자인-상태-직접-링크-구현-2026-11-02)은 기존 화면·모달의 표시 옵션을 재사용한다. 새 전체 화면 복제나 서비스 시뮬레이션은 만들지 않는다. 로그인 도움말은 `HelpToggletip.defaultOpen`, 주문서는 기존 배송지/요청사항 owner의 초기 seed, 로그아웃과 주소 삭제는 기존 확인창, 임직원 쿠폰은 기존 employee 옵션을 사용한다.

`PreviousTermsPicker`는 가입 약관 모듈에서 공통 molecule로 옮겨 가입과 잠금 해제의 실제 두 소비자가 공유한다. 기존 versions/선택 콜백·PC radio 목록·모바일 bottomSheet를 보존한다. `SupportTabs.syncQuery`는 기존 value/onValueChange controlled 계약과 타입에서 서로 배타적이며, Controlled story는 기본 모드를 명시한다. Panda 스타일·라우트 page 역할·로컬 표시 상태의 기존 소유권을 유지한다.

잠금 해제의 신규 약관 preview는 명시적 designTerms/designTermKind 표시 옵션을 사용한다. 선택 여부를 실제 동의 정책이나 표시 문자열에서 추론하지 않는다. 기존 약관/통신사 UI와 공용 ModalDialog를 재사용하고, 약관 본문·시행일은 서비스 원문을 대신하는 디자인 fixture임을 구분한다. 완전한 시각 일치 판정은 수행하지 않았다.

출처: 사용자 확정 14개 상태와 앞선 디자인 조사 노드, 현재 변경 소스·고정 fixture. 작업 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`. 기록: codex/gpt-6, 2026-11-02T09:59:35Z.

## 상품상세 옵션 입고 알림 (2026-11-03)

출처: [상품상세 Side Panel 3773:5339](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=3773-5339), 사이즈 영역 `3773:5401`·품절 옵션 `3773:5423/5427`, 첨부 코멘트의 호버·선택·CTA 전환 요구. 기존 상품상세의 `ProductDetailContent`와 공통 `ProductSizeSelector` → `SizeSelector`를 재사용한다.

- 공통 선택기의 `allowSoldOutSelection` 기본값은 false다. 상품상세에서만 true로 전달해 품절 사이즈를 알림 대상으로 선택한다. 장바구니 등 다른 소비자의 disabled 의미는 유지한다. 미제공 사이즈는 계속 선택할 수 없다.
- 품절 옵션은 #E9EAEB 배경·#B3B3B3 글자·14px 종 아이콘·4px 간격, hover/선택은 검정 1px 테두리다. Figma 관측 높이는 36px지만 기존 상세 옵션의 40px·5열·8px 간격을 유지해 별도 옵션 높이 개편으로 확대하지 않았다. 버튼은 기존 48px PC/40px MO를 재사용한다.
- 품절 선택 시 구매 옵션 목록은 숨기고 `품절` disabled / `입고알림신청` CTA를 표시한다. 판매 가능 사이즈를 선택하면 기존 누적 옵션과 구매 CTA로 돌아온다. 색상/발볼 변경은 알림 대상 선택을 해제한다.
- `/products/preview-restock`은 shoe-1 표시 fixture의 첫 색상·발볼에서 295/300 품절, 300 초기 선택을 보여 준다. 실제 재고 모델과 원본 상품 fixture는 변경하지 않는다. 입고알림신청 API·로그인·완료 전환·저장은 미구현이며 통합 소유자의 향후 연결 책임을 `[ 개발팀 바인딩 ]` 주석에 기록했다.
- PC 1600px·MO 375px에서 초기 선택과 배경/테두리/아이콘·CTA를 확인했다. 호버, 키보드 ArrowRight, 판매 가능 사이즈 선택 후 CTA 복원, 새로고침과 PC→MO resize에서 선택 유지를 확인했다. 숫자 글리프는 브라우저가 custom webfont를 사용하나 내부 family/postscript 이름이 `.`로 반환되어 서체 이름 자체의 독립 식별은 제한된다. 모바일 전용 Figma 노드는 제공되지 않아 기존 플랫폼 배치를 재사용했다.

검증: 변경 파일 ESLint/Prettier, 라우트 타입 재생성 후 TypeScript, Panda, preview-links 5개, Next/Storybook 빌드가 통과했다. 1024/1025·1199/1200px resize에서 선택을 유지하고 1024/1200/375px 문서 가로 넘침이 없음을 확인했다. 1025/1199px는 기존 1200px PC 캔버스의 가로 스크롤을 유지한다. Storybook 빌드의 외부 모듈 use client·plugin timing 경고는 남아 있다.

명시적 Storybook 플랫폼 회귀: Mobile story를 1600px에서 열어 platform-mobile 유지와 품절 선택 CTA를, WEB story를 375px에서 열어 platform-web 유지를 확인했다.

공통 선택기의 기본 Single/Multiple Storybook에서 미제공 220과 품절 230이 aria-disabled=true를 유지함을 확인했다.

## 상품상세 마크업 인계와 병합 잔여 제거 (2026-11-03)

상품상세의 `ProductPurchaseActions`/`ProductDetailFooter`에서 이미 제거된 구매 콜백 참조를 없앴다. `RouteContent`의 주문 검증·장바구니 반영·checkout 이동 잔여 코드도 제거했다. 옵션 입고알림의 선택과 PC/MO CTA, 기존 선택 옵션/수량·관심상품 토글·아코디언·탭·이미지 뷰어는 로컬 UI로 유지하며 선택 수량에 따른 금액 계산은 없다. CTA와 준비된 금액의 연결 소유권을 `[ 개발팀 바인딩 ]` 주석으로 명시했다. 공통 컴포넌트 계약은 변경하지 않았고 추가 래퍼나 전체 화면 복제는 만들지 않았다. 출처: `src/app/products/[id]/_components/ProductDetailContent.tsx`.

## 주문 화면 컴포넌트 route 소유권 (2026-11-03)

`OrdersPage`는 주문 목록·상세·반품 내역의 상태 소유자이며, `OrdersContent`, `OrdersList`, `OrdersStatus`, `OrdersProducts`, `OrderDetails`, `OrderTrackingDialog`를 `src/app/mypage/orders/_components`에 둔다. 주문/반품 page와 관련 preview·Storybook은 `OrdersPage`를 직접 사용한다. fixture와 정책 모듈은 기존 `src/components/orders`에 유지한다. `OrderStatusTracker`는 별도 compact API 없이 PC 테두리형 5열과 모바일 회색 배경형 5열 상태 바로 표시하며, 격리된 PC·모바일 스토리는 `OrdersStatus.stories.tsx`에서 확인한다.

## 주문 현황 반응형 스타일 (2026-11-03)

모바일 주문 카드에서는 결제완료(`paid`) 주문에 한해 카드 하단에 전체 폭 40px 높이의 보조 버튼 `주문 취소`를 표시한다. PC의 상품별 액션 영역에는 중복 표시하지 않는다. 취소 요청 및 결과 화면 연결은 퍼블리싱 범위 밖이며 버튼은 표시 마크업이다.

주문 현황은 하나의 `OrderStatusTracker`에서 PC·모바일 표시를 반응형으로 구성한다. 같은 `Grid`의 `border`, `bg`, `minH`에 `{ base, _mobile }` 값을 지정한다. 상태 링크는 그리드 행의 높이를 따르므로 중복 `minH`를 두지 않는다. 링크의 간격은 실제 px 값으로 명시하고 PC·모바일의 바깥 여백과 패딩을 각각 적용한다. PC는 검은 테두리와 칸 구분선을, 모바일은 회색 바탕과 작은 타이포그래피를 사용한다. 0건인 상태의 수와 라벨은 회색으로 표시한다. 상태 링크는 단일 사용 부품으로 나누지 않고 tracker의 `items.map`에서 직접 구성하며, `statusLink`는 `css()`가 반환한 className 문자열을 바로 사용한다. 상태 카운트는 화면 확인용 fixture이며 주문 route, 링크 기본 경로, 데이터 소유권은 바꾸지 않는다. 전용 비교 story는 제거하고 컴포넌트만 담은 PC·모바일 story를 둔다.

주문 기간 직접 입력은 네이티브 날짜 선택을 유지하면서 필드 배경에 달력 SVG를 표시한다. 두 날짜 필드는 PC·모바일 모두 폭 128px로 고정하고 부모의 `flex: 1` 확장 규칙은 사용하지 않는다. 모바일에서 `bg`를 다시 선언하면 CSS `background` 단축 속성이 달력 이미지를 지우므로 모바일 배경은 중복 지정하지 않는다. 브라우저 날짜 선택 아이콘은 투명 처리하여 클릭 영역을 보존하고, 날짜 및 조회 액션의 글자는 PC·모바일 모두 14px로 맞춘다.

## 주문 페이지 단일 사용 표시 조각 통합 (2026-11-03)

`OrdersProducts`의 한 번만 사용되는 배송 상태 한 줄과 `OrderDetails`의 클레임 상태 뱃지를 부모 컴포넌트 JSX로 옮겼다. 카드 헤더·주문 상품·클레임 묶음·주문 정보 영역·배송 추적 표처럼 독립적이거나 여러 화면에서 재사용되는 구성은 유지한다. 화면과 데이터/업무 소유권은 바꾸지 않는다.

## 주문 조회 날짜 표시 (2026-11-03)

주문 기간의 시작일·종료일은 `OrdersStatus.tsx`의 네이티브 날짜 입력을 유지하고, 화면 표시만 `YYYY. MM. DD`로 렌더링해 일 뒤의 점을 제거한다. 접근 가능한 입력과 날짜 변경 콜백은 그대로이며 PC 1280px·모바일 390px에서 날짜 표시를 확인했다.

## 주문 카드 PC·모바일 상태별 마크업 (2026-11-03)

Figma [모바일 주문/배송조회 2059:162544](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2059-162544)와 [PC 주문/배송조회 2121:9281](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2121-9281)의 주문 카드를 기준으로 표시를 정리했다. 상태·도착 예정일은 상품별 표시 상태에 따라 묶고, 결제완료·상품준비중·배송완료·구매확정 및 취소·반품 상품을 각각 표시한다. 상태 글자는 PC 16px·모바일 14px이고 두 환경 모두 `red80` 톤이며 옵션 글자는 공통 상품 요약의 `optionTone="subtle"`을 사용한다. 각 정상 상품에는 14px 장바구니 SVG와 `장바구니 담기`를 표시한다. 주문 취소·배송 조회·환불 신청·구매 확정·리뷰 작성하기는 상태별 버튼으로 표현하며 새 요청·계산·완료 전환은 연결하지 않았다. `OrderProductSummary`의 기존 사용처는 `optionTone` 기본값으로 이전 색상을 유지한다.

출처: 위 Figma 노드와 `src/app/mypage/orders/_components/OrdersProducts.tsx`, `src/components/common/molecules/OrderProductSummary.tsx`, `public/images/icon/orders/bag-shopping.svg`. 로컬 HTTP 응답에서 상태별 문구와 장바구니 액션 6개를 확인했다. Panda CSS 생성·변경 파일 Prettier는 통과했다. 전체 TypeScript는 기존 `.next/types` 라우트 참조 오류로 실패했고 ESLint는 설치된 `eslint-plugin-perfectionist`를 찾지 못했다. 이 시점에는 브라우저 시각 확인을 수행하지 못했다.

PC `2121:9281` 재대조에서 목록 상단의 상품/옵션정보·수량·가격 3열 헤더, 536:108:200 열 비율, 첫 상태 행 안의 주문일자·주문번호, 상품 이미지 96px와 본문 16px, 그룹 상하 32px 간격을 반영했다. PC 상품 옵션에는 수량을 중복 기재하지 않고 별도 수량 열에 표시한다. 모바일은 기존 헤더·상품 옵션 구성을 유지한다. 로컬 PC 1280px과 모바일 390px 화면을 Ego 브라우저에서 확인했고 모바일 가로 넘침은 없었다. Figma와 fixture 금액은 서로 달라 표시 데이터 값은 변경하지 않았다.

상품별 `장바구니 담기`는 공통 `Button`의 `plain` 변형을 사용하며 PC는 `md`(14px), 모바일은 `sm`(12px) 크기다.

### 주문 상세 PC·모바일 시안 재구성 (2026-11-03)

`/mypage/orders/preview-detail`은 [모바일 주문 상세 시안][^figma-order-detail-mobile-20261103]과 [PC 주문 상세 시안][^figma-order-detail-desktop-20261103]을 표시한다. 모바일은 주문 식별자, 본 주문 상품, 구매취소·반품요청, 받는사람 정보, 결제 정보, 취소·반품·교환 내역을 세로로 배치한다. PC는 상품/옵션정보·수량·가격의 3열과 환불금액·처리상태의 3열 내역을 사용한다. 예시 날짜·주문번호·금액은 `OrderRecord.detailPreview`의 플랫폼별 고정 표시값이다. 실제 주문 데이터와 서비스 요청은 연결하지 않는다. `OrderHistoryProduct.showQuantity`로 금액 없이 옵션 수량을 표시할 수 있으며 기존 기본 호출은 유지한다. 주문 상세에서만 모바일 breadcrumb를 숨기며 URL 구조는 유지한다.

로컬 3000 포트의 직접 URL에서 PC와 모바일 텍스트 및 기본 배치를 확인했다. 전역 홍보 배너와 footer는 주문상세 전용 시안 범위 밖의 기존 공용 영역이다. 전체 타입 검사는 기존 `.next/types`의 제거된 route 참조 오류가 남아 있으나 변경 파일 오류는 출력되지 않았다.

장바구니 아이콘은 PC 18px·모바일 14px로, 주문 상태 색상은 시안의 `#009dff`로 표시한다. 상품 상태와 본문 사이는 모바일 12px, 취소·반품 라벨과 상품 사이는 8px이다.

[^figma-order-detail-mobile-20261103]: `sources`의 `figma-order-detail-mobile-20261103`.

[^figma-order-detail-desktop-20261103]: `sources`의 `figma-order-detail-desktop-20261103`.

### 취소·반품 상세 변경 시안 (2026-11-03)

Figma `2182:71235`, `2182:71570`, `2203:74539`, `2203:75405`의 본문을 대조했다. PC는 상품/옵션정보·수량·가격·진행상태 4열이고, 모바일 완료 상태는 96px 상품 이미지 높이 안의 오른쪽 아래 일반 텍스트다. 취소 상세에는 환불완료일이 없다. PC 취소사유는 별도 2행(단순변심과 긴 본문), PC 반품은 환불사유 제목 아래 취소사유/단순변심 1행, 모바일은 취소 사유 제목 아래 짧은 설명이다. 반품 회수 정보는 `claim.collection`, 환불수단은 `claim.refundMethod`에서 읽는다. 시안별 날짜·금액·상태는 `claim.previewDisplay`로 명시하며 실제 환불 계산·요청은 수행하지 않는다.

PC 환불안내는 375px 오른쪽 합계 패널과 왼쪽 상품금액·배송비·반품비, 모바일은 세로 금액 목록과 무료반품 쿠폰 문구를 표시한다. 시안의 PC 반품 상태는 ‘취소완료’, 모바일은 ‘환불완료’로 서로 다르며 표시 fixture는 이 원문을 보존한다. ‘결제예정금액’도 PC 시안 원문이다. 모바일 제목 위 24px, 섹션 간 24px, 목록 버튼 아래 64px를 적용했다. 공용 홍보 배너·footer는 변경하지 않았다.

Ego 브라우저에서 취소·반품 각각 1920px PC와 375px 모바일의 실제 스크린샷·본문을 대조했다. 375/1024px 가로 넘침이 없고 1025/1199px은 기존 1200px PC 캔버스, 1200px에서는 추가 넘침이 없음을 확인했다. Panda 생성·Prettier·diff·OKF 검사를 통과했다. 전체 TypeScript는 기존 `.next/types`의 삭제된 route 참조 오류로 실패했으며 `src/` 오류는 출력되지 않았다. ESLint는 설치 환경의 `eslint-plugin-perfectionist` 누락으로 실행되지 않는다. 출처: 위 sources의 figma-claim 노드, `OrderDetails.tsx`, `OrdersContent.tsx`, `OrdersProducts.tsx`, `orders.data.ts`, `orders.types.ts` 작업 트리.

### 취소·반품 상세 주문 식별 헤더 타이포 (2026-11-03)

첨부 이미지와 기존 Figma `2189:74486`, `2182:71242`에 맞춰 PC는 Pretendard 16px/500, 라벨 #4d4d4d·값 #000, 라벨/값 간격 8px와 양끝 정렬로 표시한다. 모바일은 14px, 주문일·주문 #000/500, 주문번호 라벨·값 #777/400이며 숫자는 HOKA 폰트다. 모바일 항목 내부 간격 4px와 가운데 8px 구분점을 사용한다. 출처: 사용자 첨부 이미지, 기존 Figma 문맥, `OrderDetails.tsx` 작업 트리.

### 배송조회 PC 팝업 크기 (2026-11-03)

Figma `2121:63862`의 팝업 `2121:64323` 기준으로 `OrderTrackingDialog` PC 창을 420px에서 568px(`ModalDialog.size=md`)로 수정하고 높이 804px, 헤더 56px를 지정했다. 기존 최대 높이 `100dvh - 48px`와 본문 스크롤, 모바일 Drawer는 유지한다. `/mypage/orders/preview-tracking` URL과 닫기 동작 소유권은 그대로다. 출처: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2121-63862 및 `src/app/mypage/orders/_components/OrderTrackingDialog.tsx` 작업 트리. 이번 범위는 창 크기이며 내부 텍스트·표 스타일은 별도다.

### 주문 취소 신청 진입 연결 (2026-11-03)

주문 목록의 결제완료 그룹 `주문 취소` 버튼은 `OrderCardActions.onCancel(order)`를 통해 `OrdersPage`가 소유한 `cancelId`를 설정한다. 선택한 주문을 `OrderCancelRequest`에 전달하며 닫으면 원래 목록을 유지한다. `/mypage/orders/preview-cancel-request`는 기존 클레임 상세가 아닌 동일 신청 팝업을 바로 연다. 반품 신청 경로와 상세 화면은 이번 변경 범위 밖이다. screen-index IA 178의 기존 신청 링크를 유지하고 source graph를 재생성했다.

Figma PC `2203:77591`, 모바일 `2203:76651`을 기준으로 568px PC 모달·모바일 하단 팝업에 상품 체크, 수량, 사유, 상세내용, 고정 금액을 배치했다. 입력은 로컬 초안이며 실제 취소 요청·금액 계산·완료 이동은 미연결이다. 데이터는 전달된 `order.items`를 사용한다. 출처: `OrdersPage.tsx`, `OrdersProducts.tsx`, `OrderClaimRequest.tsx`, `orders/[preview]/page.tsx` 작업 트리 및 사용자 Figma 섹션 `2203:76650`.

주문 취소 신청의 사유 선택은 공통 `Dropdown`을 사용한다. `label="사유"`, `required`, `value={reason}`, `onValueChange={setReason}`으로 제목·필수 표시·선택 상태를 연결하고 중복 FormField와 native Select를 제거했다. 신청 진입 URL은 유지한다. 출처: `OrderClaimRequest.tsx`, `common/atoms/Dropdown.tsx` (2026-11-03).

공통 Dropdown의 `layer="modal"`은 포털 z-index를 120으로 지정해 ModalDialog(100) 위에서 옵션을 클릭할 수 있게 한다. 기본 layer는 기존 10을 유지한다. 취소 사유에만 modal 옵션을 적용했다.

Dropdown 기본 화살표는 인라인 SVG 대신 공통 Icon의 `src="/images/icon/form/sort-down.svg"`와 mask 모드를 사용한다. indicator 커스텀 슬롯·너비/높이·기본 색상·disabled 색상 계약을 유지한다(2026-11-03). 출처: `src/components/common/atoms/Dropdown.tsx`, `public/images/icon/form/sort-down.svg`.

Dropdown의 기본 `indicatorSize`는 18px이다. `indicatorWidth`·`indicatorHeight`는 기본적으로 이 값을 따르며, 호출부가 명시한 개별 크기와 커스텀 indicator는 유지한다(2026-11-03). 출처: `src/components/common/atoms/Dropdown.tsx`.

### 환불 신청 연결 (2026-11-03)

OrderClaimRequest의 kind 옵션으로 취소와 반품 신청을 공유한다. 배송완료 주문의 환불 신청 버튼은 onReturn(order)를 통해 선택한 주문의 팝업을 열고, /mypage/orders/preview-return-request는 같은 화면을 직접 연다. 반품은 수량 조절 없이 상품 체크와 사유·상세내용을 입력하며 회수 안내·환불예정금액을 표시한다. 실제 환불 요청·계산은 미연결이다. 출처: OrderClaimRequest.tsx, OrdersPage.tsx, OrdersProducts.tsx 및 Figma 2203:90945, 2203:76721. IA 178의 기존 주소는 유지하고 source graph를 재생성했다.

환불(반품) 신청 요약에서 반품비 값인 ‘사유 선택 후 확인’만 subtle로 표시한다. 상품금액과 취소 신청의 금액은 primary를 유지한다. 출처: OrderClaimRequest.tsx (2026-11-03).

신청 요약의 취소·환불예정금액은 숫자를 EN heading7, 원 단위를 body3/medium으로 분리하고 2px 간격·baseline 정렬로 표시한다. 출처: OrderClaimRequest.tsx (2026-11-03).

## 취소·반품 목록 시안 정렬 (2026-11-03)

Figma 섹션 `2134:82959`의 PC `2134:84176`, 모바일 `2158:69893`과 빈 목록 `2134:85212`, `2134:83029`를 대조했다. OrdersList는 96px 이미지, PC 20px 표 제목·16px 본문·주문번호 별도 행, 모바일 14px 본문·24px 카드 간격을 사용한다. 모바일 완료 상태는 우측 아래 회색(#777) 환불완료 텍스트, PC는 취소완료/환불완료 일반 텍스트다. 옵션은 보조색, 주문번호는 3차색으로 구분한다. 빈 목록은 PC 상하120px·16px, 모바일 상하96px·14px다.

기간 필터의 PC 순서는 1년/6개월/3개월/1개월/직접설정, 모바일은 역순 기간 뒤 직접설정이며 기본 날짜는 2026.01.01~2026.08.30이다. 일반 주문 목록의 필터 기본값은 유지한다. `/mypage/returns`와 `/mypage/returns/preview-empty` 주소 및 기존 두 건의 주문 fixture, 상세 선택 연결을 유지한다. 출처: OrdersList.tsx, OrdersStatus.tsx, OrdersContent.tsx, OrdersPage.tsx 작업 트리.

검증: 로컬 1920px/375px 렌더링, 모바일 가로 넘침 없음·96px 이미지·14px #777 상태, 반품 상세 진입과 빈 목록 문구를 확인했다. Panda 생성 성공. 전체 tsc는 기존 `.next/types`의 삭제 라우트 참조 오류로 실패했고 소스 오류는 없었다. ESLint는 설치된 eslint-plugin-perfectionist를 찾지 못해 실행 실패했다.

공통 표시 보정도 함께 반영한다: DescriptionList 설명의 기본 tone을 primary로, StepIndicator 모바일 단계 라벨의 tone을 primary로 명시했다. 출처: src/components/common/atoms/DescriptionList.tsx, src/components/common/molecules/StepIndicator.tsx 작업 트리.

## 취소·반품 상세 표시 데이터 경계 정리 (2026-11-03)

OrderClaimDetail은 order 대신 준비된 ClaimDetailDisplay를 받는다. 기존 선택적 previewDisplay 우선 적용을 제거하고 OrderClaim.detailDisplay에 PC·모바일 표시값과 완성된 items를 명시했다. OrdersContent가 현재 플랫폼의 display를 전달한다. 상세 컴포넌트는 옵션·수량·금액을 덮어쓰거나 상태·사유·날짜를 추론하지 않으며, Typography 포맷과 배치·onList만 유지한다. 실제 조회·표시 모델 구성과 갱신은 연결 소유자 책임이다. 기존 직접 URL과 상세 선택은 유지한다.

출처: src/components/orders/orders.types.ts, orders.data.ts, src/app/mypage/orders/_components/OrderDetails.tsx, OrdersContent.tsx 및 정식 명령으로 재생성한 sourceGraph.generated.json 작업 트리. 검증: 이전 커밋에서 렌더링하던 값과 새 fixture의 취소/반품 × PC/MO 네 조합을 비교해 완전 일치 확인; Panda 생성 성공. tsc는 기존 .next/types 오류로 실패했으나 src 오류는 없었다. 이번 구조 변경에서 브라우저 시각 검증은 재실행하지 않았다.

## 주문 상세 마크업 책임 정리 (2026-11-03)

OrderDetail도 OrderDetailDisplay를 직접 받는다. activeItems·claimGroups·history·받는사람·결제수단·각 금액과 상태 문구는 orders.data.ts의 명시적 고정 fixture이며 원본 주문으로부터 런타임에 생성하지 않는다. 컴포넌트의 filter/some, 모바일 slice, PC Array.from 복제, 옵션/수량/금액 덮어쓰기와 금액 fallback을 제거했다. DetailProduct는 받은 상품만 표시하며 미제공 금액을 0원으로 가정하지 않는다. 플랫폼은 배치와 fixture 선택에만 사용한다. 개발팀은 실제 데이터의 분류·상태 결정·금액 계산과 조회 갱신을 연결한다.

OrdersContent는 현재 선택한 주문의 준비된 display와 화면 확인용 콜백을 전달한다. claimId로 해당 상세를 선택하는 기존 로컬 탐색과 배송조회·목록·리뷰 주소·삭제 확인 URL을 유지한다. 이 변경에 API·요청·저장·완료 처리는 추가하지 않았다. 작업 트리 출처: OrderDetails.tsx, OrdersContent.tsx, orders.types.ts, orders.data.ts, sourceGraph.generated.json.

검증: 변경 전 4개 주문의 PC/MO 표시값 8조합과 새 고정 fixture의 완전 일치를 비교했다. 런타임 소스에 filter/slice/Array.from/flatMap/detailPreview/상태 lookup이 남지 않음을 확인했다. Panda 생성 성공. 전체 tsc는 기존 .next/types 오류로 실패했으며 src 오류는 없었다.

추가 브라우저 확인: /mypage/orders/preview-detail의 PC 1920px·모바일 375px 본문과 표시 금액, 모바일 가로 넘침 없음, 반품상세보기 클릭 후 반품 상세 진입을 확인했다.

## 취소·반품 목록 표시 데이터 분리 (2026-11-03)

ClaimHistoryList는 준비된 ClaimHistoryItem[]을 items로 받아 단순 반복한다. getClaimLines 기반 상품 추출·수량 대체, 주문/클레임 중첩 순회와 상태 판단을 제거했다. ClaimHistoryProduct도 claim 대신 상태 문자열을 받는다. PC/MO 상태 문구, 날짜·주문번호·상품은 previewClaimHistory 고정 fixture에 명시한다. 빈 화면은 items.length로 표시하며 색상·타이포·간격은 유지한다.

OrdersPage의 claimHistoryItems는 현재 전달된 props를 표시한다. 외부 initialOrders 사용 시 준비된 목록 행도 함께 전달해야 하며 생략하면 빈 목록이다. 기본 데모만 previewClaimHistory를 사용한다. onHistoryDetail은 orderId/claimId 선택과 상세 화면 열기만 담당한다. 실제 상품 분류·수량/상태 결정·조회는 구현하지 않는다. 출처: OrdersList.tsx, OrdersContent.tsx, OrdersPage.tsx, orders.types.ts, orders.data.ts, sourceGraph.generated.json 작업 트리.

검증: 두 행의 PC/MO 상품·수량·날짜·상태가 기존 표시와 동일함을 비교했다. 목록 소스의 getClaimLines/flatMap/some/claim.state/kind 제거 확인, Panda 생성 성공. 로컬 PC/MO 목록 본문을 확인했다.

추가 검증: 모바일 목록 행 클릭 후 반품 상세 진입, /mypage/returns/preview-empty 빈 안내 확인. Prettier·OKF·diff 검사 통과. 전체 tsc는 기존 .next/types 오류로 미통과이며 src 오류는 없었다.

2026-11-03: OrdersListContent의 현황·기간 필터·주문/클레임 목록 호출부에 섹션 제목 JSX 주석을 추가했다. 표시·라우팅 변경은 없다. 출처: OrdersList.tsx.

2026-11-03 상품 행 재사용: OrdersList의 ClaimHistoryProduct를 제거하고 기존 OrderHistoryProduct의 onClick 옵션으로 상세 진입을 연결했다. 클릭 모드와 cartAction은 타입에서 함께 사용할 수 없으며 기본 호출부는 기존 div·장바구니 표시를 유지한다. OrderProductSummary의 선택적 amountLanguage=en으로 클릭 카드의 기존 숫자 폰트를 보존하고 기본 금액 표시는 유지한다. 출처: OrdersList.tsx, OrdersProducts.tsx, OrderProductSummary.tsx, sourceGraph.generated.json. 모바일 브라우저에서 96px 카드·가로 넘침 없음·중첩 버튼 없음·반품 상세 진입 확인.

2026-11-03: OrderClaimRequest의 예정금액 숫자는 web/mo heading7과 semibold를 명시한다. 현재 PC 28px·모바일 16px이며 PC 크기 변경은 이번 커밋에 포함하지 않는다. 경로·동작 변경 없음. 출처: OrderClaimRequest.tsx 작업 트리.

## 9개 디자인 영역의 상태 표현 조사 (2026-11-03)

[IA 누락 대응표](routing.md#9개-디자인-영역의-ia-상태-링크-재조사-2026-11-03)에 FAQ 직접 상태 링크 누락 1개, 적용 여부 미확정 로그아웃 안내 1개와 Main/PLP/PDP 접근 한계를 기록했다. 사이즈 가이드 6개 데이터 변형은 사용자 후속 지시로 중복 화면으로 취급해 누락 집계와 작업 범위에서 제외했다. 제품 UI·스타일·Storybook·표시 fixture는 수정하지 않아 기존 구현에 영향이 없다.

사이즈 가이드의 신발 남성 inch·여성 cm·공용 cm, 상의 남성/여성 표와 하의 남성 표는 기존 로컬 선택 UI로 표현하며 사용자 확정에 따라 별도 IA 고정 상태 링크를 요구하지 않는다. 러닝 베스트·양말 섹션의 네 프레임은 실제 선택 탭과 표가 상의 여성으로 보이므로 섹션명만으로 다른 제품 상태를 만들지 않는다. 상의·하의 cm/inch 이름의 프레임 쌍도 표가 같아 별도 단위 상태로 확정하지 않았다. FAQ 시안은 “회원 혜택은 무엇인가요?” 펼침이며 현재 소스의 PC 기본 첫 질문과 MO 닫힘에서 이를 고정해 여는 URL이 없다.

출처: 대응표의 Figma 노드와 제품 이미지, `src/app/support/size-guide/page.tsx`, `src/app/support/size-guide/_components/SizeGuidePanel.tsx`, `src/app/support/faq/_components/FaqContent.tsx`, `src/app/support/faq/faq.data.ts`, 기존 `screenConnections.ts`. 로컬 IA 링크 클릭과 preview-links 6개 통과를 확인했지만 전체 PC/MO 시각 일치나 회귀 검증은 수행하지 않았다. 기준 HEAD: `c69358e5221beb6df59a17886835b44505b7a4dc`; 조사·기록: codex/gpt-6, 2026-11-03T10:40:00+09:00. 기존 출처·generated 기록·draft 신뢰 상태는 유지한다.

## 런칭 캘린더 시안 적용 (2026-11-03)

[런칭 캘린더 구현 기록](launch-calendar.md)은 Feed·Upcoming·In Stock·발매 예정 상세의 Figma 노드·실측·화면 URL·인계 경계를 설명한다. route-private Content/Detail은 기존 공통 ContentLayout·ContentHeader·ContentSection·Button·DescriptionList·SizeSelector·Carousel와 준비된 fixture를 재사용한다. PC는 수급 시안, MO는 사용자가 지정한 RUN Club 시안 2921:5026의 1열·정사각 이미지·32px 둥근 탭·단일 이미지 캐러셀 패턴이다. 독립 WEB/Mobile Storybook에 네 시나리오를 등록했고 Mockup story는 추가하지 않았다. 공통 컴포넌트의 기본 동작과 전역 플랫폼·폰트는 변경하지 않는다.

## FAQ 펼침과 장시간 미입력 안내 상태 구현 (2026-11-03)

[IA 상태 URL 대응표](routing.md#faq-펼침장시간-미입력-안내의-ia-상태-url-2026-11-03)의 두 상태를 기존 소유자에 작은 표시 옵션으로 추가했다. FAQ의 `previewExpanded`는 전용 fixture의 첫 항목만 처음부터 펼치고 기존 기본/빈 결과·검색·분류·접기 구조를 유지한다. 제목과 본문이 원래 FAQ 데이터에서 다른 항목에 있다는 디자인 차이는 표시 fixture로 명시했으며 기본 질문·답변을 바꾸지 않았다. 빈 결과와 펼침 옵션은 타입에서 동시 사용을 막는다.

로그인 `showSessionTimeout`은 45:1394의 제목·본문·확인 버튼과 14px 모서리, 343px 최대 너비를 기존 `ModalDialog`로 표시한다. 제목/본문/버튼 간격·모바일 표시를 Panda로 구성하고 해당 디자인에 없는 X 버튼은 이 fixture의 header CSS에서 숨긴다. 확인·Escape로 닫으며 선택적인 `finalFocus`는 Base UI의 동일 옵션을 전달해 직접 열린 안내를 닫을 때 아이디 필드로 돌아가게 한다. 공용 모달의 기존 기본값·선택하지 않은 소비자는 유지한다. 세션 판정·종료·타이머는 프론트 연동 소유자의 후속 책임이다.

검증은 위 대응표의 실제 PC/MO 검사·IA 클릭·기본 상태 회귀와 변경 파일 ESLint/Prettier·타입·Panda·Next/Storybook 빌드·기존 검사 7개다. 전체 모달/Storybook 실행이나 픽셀 일치 판정은 하지 않았다. 출처: 위 대응표의 Figma·구현 파일, `src/components/common/layouts/ModalDialog.tsx`와 설치된 Base UI `DialogPopup.finalFocus` 타입. 검토 HEAD `889cf058339d51f9d36103e24e0732ab37fc14ae`; 기록 codex/gpt-6, 2026-11-03T10:49:20+09:00. 기존 출처·draft 신뢰 상태를 유지한다.

## Storybook 제거 (2026-11-03)

Storybook 설정·스토리·시나리오·문서·fixture를 제거했다. IA는 실제 페이지와 고정 상태 URL만 연결한다. 진행 상태 자료는 screenProgress.ts로 옮겨 기존 PC/MO 수급·퍼블리싱 상태와 override를 보존했다. Panda 스토리 제외와 저장소 지침의 Storybook 요구도 정리했다.

출처: 사용자 요청과 위 파일의 현재 작업 트리. 기록: codex/gpt-6, 2026-11-03T04:36:24.907Z. 기존 generated·source_revision·draft 상태와 과거 출처는 보존한다.

## 쿠폰 1차 개발 범위 조정 (2026-11-03)

사용자 요청에 따라 `src/app/mypage/coupons/_components/CouponManagement.tsx`의 쿠폰 등록 입력·안내·등록 상태·완료 팝업과 전체/상품할인/배송할인 탭을 `1차 개발 범위 제외` 주석으로 보관하고 렌더링에서 제외했다. 목록은 분류 필터 없이 준비된 쿠폰 전체를 대상으로 기존 5개 단위 더보기와 상세 열람을 유지한다. 임직원 쿠폰과 빈 목록은 유지하며 실제 등록 요청·완료 전환은 구현하지 않는다. 기존 쿠폰 Figma 적용 기록 중 등록/분류 UI의 노출 설명은 이 결정으로 대체한다.

기본 URL은 `/mypage/coupons`다. 기존 등록 오류·완료 preview 파일과 호출 타입은 복원 및 참조 호환을 위해 남기지만 등록 UI/팝업을 표시하지 않는다. `src/app/screen-index/screenConnections.ts` IA196의 등록 오류·완료 링크도 주석 처리하며 빈 목록·임직원 연결은 유지한다. 출처는 이번 사용자 요청과 위 두 소스이며 기존 draft·provenance는 유지한다.

검증: PC1600px·MO375px에서 기본/빈 목록/임직원/등록 오류/등록 완료/상세 URL의 등록 영역·분류 탭 미노출과 가로 넘침 없음을 확인했다. 상세 열기·Escape 닫기와 더보기 5→10개 표시를 확인했다. TypeScript·변경 ESLint/Prettier·Panda·preview-links 6개 검사가 통과했다. 전체 Next 빌드는 이번 변경에서 재실행하지 않았다.

## 상품 목록 호버 색상 캐러셀 (2026-11-03)

ProductCard의 PC listing에서 큰 이미지·테두리를 띄우던 Quick View를 제거했다. 기본 활동/색상·발볼 요약은 유지하고, 마우스 호버 또는 키보드 포커스 시 같은 하단 영역을 ProductOptionList의 기존 preview 캐러셀로 교체한다. 썸네일 80×53px·간격 4px·좌우 이동·스크롤바를 재사용한다. 초기 72px 최소 높이 방식은 아래 호버 높이 보정에서 콘텐츠의 실제 높이를 확보하는 Grid 방식으로 대체했다. 색상 ID는 현재 표시 옵션에서 찾고 선택 이미지를 카드 썸네일에 반영한다. Escape로 요약으로 돌아가며, 모바일의 34px 옵션 목록과 history/showcase 표현은 유지한다.

요청 출처: [기본 카드](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=2939-4302), [호버 카드](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=2023-3775), [목록](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=2023-3501). 사용자 확정 동작과 기존 캐러셀 규격으로 구현했다. 디자인 API 429와 브라우저 로그인 필요로 최신 프레임 구조·수치·이미지는 확인하지 못했으므로 시안 실측 일치를 주장하지 않는다.

검증: 전체 lint·typecheck와 Panda 생성, Next 프로덕션 빌드(146개 정적 페이지 생성) 통과. 실행 화면에서 PC 호버 시 별도 미리보기 section 0개, 썸네일 80×53px/간격 4px, 좌우 이동(다음 scrollLeft 108px·이전 0px), 색상 선택 이미지 변경, Escape 복귀, Tab 진입, 기본/호버 카드 높이 516.4375px 동일(1440px)을 확인했다. 390px에서는 기존 2열·활동·색상 썸네일과 가로 넘침 없음(clientWidth/scrollWidth 375px)을 확인했다. 1024px는 캐러셀 없이 모바일 표시, 1025/1199px는 기존 1200px PC 캔버스, 1200px는 clientWidth/scrollWidth 1185px 동일이었다. 검색 결과에도 적용되고 최근 본 상품 history·상세 추천 showcase에는 해당 캐러셀이 없음을 확인했다. 기존 hoka/Pretendard family와 로드된 face를 확인했으며 폰트 정의는 수정하지 않았다. 서비스 요청/저장 계약은 추가하지 않았다. 작업 트리 출처는 위 세 파일이며 기존 동시 변경은 보존했다.

## 상품 목록 호버 높이 보정 (2026-11-03)

`/products?gender=men&sort=popular`의 1421×1252 화면에서 기본 옵션 영역 72px보다 스크롤바를 포함한 캐러셀 75px가 커 첫 상품 호버 시 다음 행이 3px 내려가는 현상을 재현했다. 임의의 고정 최소 높이를 없애고 ProductDetailsOptions의 기본 요약과 캐러셀을 같은 Grid 셀에 배치해 두 콘텐츠의 실제 높이 중 큰 값을 항상 확보한다. visibility로 표시를 전환하며 숨긴 캐러셀은 aria-hidden과 inert로 읽기·키보드 진입에서 제외한다. 모바일/history/showcase는 기존 구성을 유지한다.

검증: PC1421·1200·1025px에서 첫 세 상품 각각의 진입·이탈 전후 6개 상품의 y/높이 값이 동일했다. 1421px 첫 행 타일 높이 511.03125px·다음 행 y 857.03125px가 유지된다. 색상 선택·Escape·Tab 진입을 확인했고, 숨긴 캐러셀의 inert/aria-hidden을 확인했다. MO390px는 캐러셀 0개·clientWidth/scrollWidth 375px 동일이다. 공유 작업 트리의 lint·타입·Panda·Next 빌드(정적 페이지 146개)가 통과했다. 출처는 사용자 브라우저 코멘트와 ProductCard.tsx 작업 트리이며 서비스 연결 계약은 변경하지 않았다.

## 상품 목록 프로모션 배지 색상 보정 (2026-11-03)

사용자가 [배지 노드 3879:3533](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP?node-id=3879-3533)을 지정하고 색상값 `Markdown/Red-100 #E10F00`을 직접 확정했다. ProductCard listing의 프로모션 글자와 구분선을 #E10F00으로 표시한다. 저장소에서는 같은 값의 기존 red.80/--color-red-80 토큰을 재사용하며 전역 red.100이나 브랜드 텍스트 토큰을 재정의하지 않는다.

Badge.promotionTone은 brand(기본값)/red80의 typed 옵션이며 프로모션 모드에서만 허용한다. 기존 ProductCard의 error override도 이 옵션으로 연결해 글자와 구분선의 색을 일치시킨다. 공통 Badge 기본값과 history의 기존 표시 override, 일반 텍스트·로고·버튼 배경은 유지한다. 앞서 원복한 전역 브랜드 텍스트 변경을 다시 적용하지 않는다.

검증: PC1421/MO390의 실제 목록에서 Exclusive·New를 모두 rgb(225, 15, 0)으로 확인했다. 관심상품 history에서는 기존 New의 파랑 rgb(0, 157, 255)이 유지됨을 확인했다. 공유 작업 트리의 lint·타입·Panda·Next 빌드가 통과했다. Figma 구조화 읽기는 API 제한으로 미수행이며 HEX의 근거는 사용자 답변이다. 출처는 Badge.tsx·ProductCard.tsx 작업 트리다.

## 상품 타일 디자인 시스템 반영 (2026-11-03)

[상품 타일 페이지](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=497-774)의 구조화 데이터에서 모바일 기본 컴포넌트 1710:8200, PC 목록 1722:8380, PC 색상 호버 1722:8412를 확인했다. 별도 13pt/14pt 비교안과 가이드 판넬의 외곽선은 제품 스타일로 사용하지 않았다. 기존 사용자 확정 프로모션 #E10F00은 파란 배지 예시보다 우선해 유지했다.

- ProductCard의 listing은 모바일 성별·상품명 14px/400, 가격 13px/400, 배지 아래 6px·성별/상품명 2px·가격 앞 4px로 구성한다. PC 성별·상품명·가격은 16px이며 정보 간격은 12px이다. 활동 라벨은 PC 14px/행간 1.5, 모바일 12px/행간 1.3과 세로 패딩 2px이다.
- listing 배지는 PC 500·모바일 400이며 복수 라벨 간격은 8px, 구분선은 1.5×13px이다. 관심 아이콘과 버튼은 PC 24px·모바일 18px로 이미지 우상단의 기존 16px/10px 위치를 따른다.
- ProductOptionList.preview는 listing에서만 사용한다. 기존 80×53px/4px를 시안의 48×48px/6px로 바꾸고 Image dimensions/sizes 및 한 항목 이동 단위를 54px로 함께 갱신했다. 숨김·표시 콘텐츠가 같은 Grid 셀의 높이를 확보하는 방식은 유지한다. 모바일 34px와 history/cart/grid 규격은 유지한다.
- 공유 ProductPrice의 숫자는 HOKA, 한글 원 단위는 Pretendard로 분리한다. listing 모바일만 원 단위도 13px/400으로 맞추며 history/showcase의 기존 크기·강조는 유지한다. 실제 폰트는 CDP에서 사용자 폰트 글리프 사용을 확인했고, 내부 이름이 `.`인 HOKA face는 로드된 TheFutureHOKA_Regular 자산과 layout의 Regular 파일에 대응시켰다.

실행 검증: /products의 PC1421·MO390에서 계산 스타일·간격·가격/할인·관심 아이콘과 이미지 표시를 확인했다. PC 호버 진입·이탈 전후 첫 6개 카드의 y/높이가 동일했고 색상 선택·Escape·Tab 진입을 확인했다. 1024px는 모바일·색상 캐러셀 0개, 1025/1199px는 기존 1200px 캔버스, 1200px는 clientWidth/scrollWidth 1185px 동일, MO390은 375px 동일이었다. /의 showcase와 /mypage/wishlist의 history를 PC/MO에서 확인했다. 공통 플랫폼·라우트·API·표시 데이터 계약은 바꾸지 않았으며 기존 option ID 선택과 callback 소유권을 유지한다. Storybook은 이미 제거된 상태라 별도 스토리 검증은 수행하지 않았다.

검사: 변경 TSX 2개의 ESLint·Prettier와 Panda 생성 통과. 전체 lint는 동시 작업 중인 OrdersList의 미사용 OrderHistoryProduct, OrdersStatus의 미사용 returns 2건으로 실패했다. 첫 typecheck는 삭제된 cart/preview-selected를 참조하는 기존 .next 생성 타입 때문에 실패했으며 Next 빌드의 타입 검사·정적 페이지 145개 생성과 생성 타입 갱신 후 typecheck는 통과했다. 마지막 활동 라벨 대조에서 기존 Typography 규칙에 의해 PC 행간이 18.2px로 남는 것을 확인해 `&&`로 우선순위를 보정하고 생성 CSS의 PC 1.5/MO 1.3 선언을 확인했다. 이 마지막 우선순위 보정 후 브라우저 재측정은 수행하지 않았다. 이 기록의 소스는 ProductCard.tsx·ProductOptionList.tsx 작업 트리이며 위 과거 출처·검증 이력을 대체하지 않는다. 기록 주체: codex/gpt-6, 2026-11-03T05:44:00Z.

## 최종 상품 타일 기준과 홈 보정 (2026-11-03)

사용자가 최종본으로 지정한 PC 1722:8232·모바일 1679:763·컴포넌트 497:864를 다시 읽었다. 실제 메인 1722:8233/1679:770, 목록 1722:8380/1679:1232, 호버 1722:8412와 모바일 컴포넌트를 대조했다. 컴포넌트 섹션에는 14px 기본 1710:4920과 13px 보조 프레임 1768:6666이 함께 있으며, 메인/목록 인스턴스는 14px 기본을 사용한다. 전체 모바일 본문을 13px로 바꾸지 않는다. PC 배지의 파랑 예시와 기존 빨강 결정의 충돌은 사용자 답변으로 PC/MO 모두 #E10F00 유지가 재확정됐다.

ProductCard.showcase의 성별·상품명은 PC 16px/MO 14px/400, 모바일 가격과 원 단위는 13px/400이다. PC 성별/상품명 간격 10px·가격 앞 16px, 모바일은 2px·4px로 구성한다. 긴 상품명 말줄임, 옵션·식별자·가격 표시 데이터와 상세 링크는 기존 소유권을 유지한다. ProductThumbnail.showcase가 이미지 비율을 소유하며 PC는 관측 프레임 293.6:367.25(약 4:5), MO는 3:4다. 기본 모바일 카드 폭은 150px이고 홈의 기존 유동 슬라이드 폭은 유지한다. HomeContent의 양 플랫폼 3:4 강제 override를 제거해 홈과 상세/런클럽 추천의 공통 showcase가 같은 기준을 사용한다. listing의 정사각형 이미지, history 및 summary 모드는 유지한다.

실행 검증: 홈 MO375에서 이미지 150×200px·본문 14px·가격 13px·간격 2px/4px, PC1421에서 이미지 246.390625×308.1875px·본문/가격 16px·간격 10px/16px를 확인했다. 상품 상세 추천도 PC/MO의 비율·크기·긴 상품명 말줄임을 확인했고 관심상품 history는 양 플랫폼 본문/가격 14px·정사각형을 유지했다. 기존 목록 활동 라벨 행간을 PC 21px/MO 15.6px로 재측정해 앞선 미확인 사항을 해소했다. 빨간 배지 색상, 목록 호버 진입·이탈 전후 첫 6개 카드의 y/높이 동일성과 실제 폰트 글리프 사용을 확인했다. 1024는 MO 3:4·가격 13px, 1025/1199는 기존 1200px PC 캔버스, 1200은 clientWidth/scrollWidth 1185px 동일이었다. 명시적 preview 플랫폼과 플랫폼 owner는 수정하지 않았다.

검사: 변경 TSX 3개의 ESLint·Prettier, Panda 생성, Next 프로덕션 빌드의 타입 검사·정적 페이지 145개 생성 통과. 전체 lint는 별도 OrdersStatus.tsx의 미사용 returns 한 건으로 실패했다. 최종 hoka-markup-handoff 검토에서 비율의 공통 owner, 부모 간격, Panda, Next Image·기존 폰트와 데이터/콜백 경계를 확인했다. 새 래퍼·상태 URL·서비스 처리는 추가하지 않았다. 장바구니·주문·리뷰의 별도 상품 행은 이번 공통 카드 변경에 포함하지 않는다. 출처: 위 최종 Figma 링크·사용자 색상 답변과 src/components/common/molecules/ProductCard/ProductCard.tsx, ProductThumbnail.tsx, src/app/_components/HomeContent.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-03T06:00:55Z.

## 상품 타일 글자 크기 토큰 연결 (2026-11-03)

사용자의 디자인 토큰 사용 요청에 따라 ProductCard의 직접 14px 지정은 기존 fontSizes.14로, 웹 16px fallback은 var(--font-sizes-16)으로 전환했다. 기존 설정에 13 토큰이 없어 최종 모바일 Price 컴포넌트와 메인/목록 인스턴스에서 공통 확인한 13px를 panda.config.ts의 fontSizes.13 = 0.8125rem으로 등록하고 모바일 가격에서 fontSize: '13'으로 사용한다. 1.3 행간도 기존 body 토큰을 재사용한다. PC 활동 라벨의 1.5는 이후 기본 프리셋의 lineHeights.normal을 확인해 아래 스타일 토큰 정리에서 연결했다. 당시 사용자 정의 설정만 보고 대응 토큰이 없다고 기록한 내용을 정정한다.

브라우저 검증: 기본 root 16px에서 홈/목록 제목 14px·가격 13px, PC 제목/가격 16px를 확인했다. root를 임시로 20px로 바꾸면 홈 제목 17.5px·가격 16.25px로 토큰 비율에 따라 확대되고 원래 값으로 복원된다. 생성 CSS가 font-size: var(--font-sizes-13)을 참조하며 실제 HOKA/Pretendard 폰트 자산을 로드하는 것도 확인했다. 변경 config·컴포넌트 ESLint·Prettier, Panda와 토큰 전환 후 Next 빌드의 타입 검사·145개 정적 페이지 생성 통과. 전체 lint의 별도 OrdersStatus returns 오류는 위 기록과 같다. 출처: 사용자 요청, 최종 모바일 디자인과 panda.config.ts·ProductCard.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-03T06:05:22Z.

## 상품 타일 스타일 토큰과 캐러셀 (2026-11-03)

ProductCard·ProductThumbnail·ProductOptionList의 정확히 대응하는 간격·크기·색상·비율을 기존 Panda 토큰으로 연결했다. 2/6/10/12/16/18/24/32/48px는 해당 spacing/sizes 토큰, 1.5 행간은 기본 normal, 정사각형/모바일 3:4는 media.oneByOne/portrait를 사용한다. Wishlist·Icon처럼 CSS 크기 문자열을 받는 props는 token.var를 전달한다. border/outline/shadow/grid/flex 문자열 안에서도 token(...)을 사용한다. 이미지 배경은 기존 #F7F7F9와 같은 black.10이며 #F3F3F3인 surface.subtle로 바꾸지 않는다. 품절 dim은 black.100/50으로 색상과 알파를 보존한다.

대응 토큰이 없는 1.5×13px 배지 구분선, 34/60/74/76/150px 표시 크기, 180ms transition, 50px 캡슐 반경, 정확한 PC 이미지 비율 293.6:367.25는 그대로 유지한다. 의미가 다른 formField 크기나 근사한 4:5로 대체하지 않는다. Next Image의 intrinsic width/height·sizes 및 컴포넌트 size enum은 CSS 스타일 토큰과 구분한다. 새 전역 토큰은 추가하지 않았다. 후속 Vertical 가이드에서 공용 주문 요약 이미지의 96/64px도 sizes.24/16으로 연결했다.

캐러셀 이동 단위는 첫 썸네일의 실제 너비+계산된 gap에서 읽어 rem 확대를 따른다. NAV 수정 전 기본 48px/6px에서 옵션 12개의 scrollWidth 642px·viewport 327px·이동 끝 315px와 이전 0px를 확인했다. 아래 최종 NAV 보정 후 viewport는 347px·이동 끝은 295px다. root 20px에서는 60px/7.5px가 되고 한 번 이동값 270px가 실제 크기에 맞는다. 사용자 요청으로 history의 163.5px 정보 폭 제한을 제거해 카드 전체 폭을 사용한다. PC 가이드에서 카드/정보/옵션 viewport가 모두 260px이며 옵션 12개 총 폭은 956px이다. history는 가로 스크롤과 thin 스크롤바를 표시하고 history/모바일 옵션 행은 포커스·방향키로 이동한다. 줄바꿈 대신 캐러셀 계약을 유지한다. PC history 방향키 40px, 모바일 옵션 37px 이동과 모바일 clientWidth/scrollWidth 375px 동일을 확인했다.

토큰만 전환한 시점의 /products·홈·관심상품·품절 목록 PC1421/MO375 비교에서 카드 외곽 배치·간격·색상은 유지됐다. 내부 자동 높이 img 5개의 1px 미만 차이는 별도로 구분했고 픽셀 일치율을 주장하지 않는다. 이후 사용자가 요청한 history 전체 폭과 스크롤 표시 변경은 의도한 차이다. 출처: 사용자 요청, 위 세 공통 컴포넌트와 OrderProductSummary.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-03T06:44:42Z.

## 퍼블리싱 가이드 상품 타일과 Vertical 재사용 (2026-11-03)

/publishing-guide?tab=product-tiles의 상품 타일 탭은 모달 다음에 위치한다. 폼 탭과 같은 GuideTimeline·코드 색상 표시·복사 버튼·GuideCopyToast를 사용한다. Horizontal은 상품 목록/할인/관심 선택/품절/메인·추천/history 6개, Vertical은 장바구니/주문·결제/주문·배송/취소·반품 4개다. PC에는 고정 web/mobile context와 대응 플랫폼 클래스로 나란히 비교하며, 실제 모바일 viewport에서는 모바일 예시만 노출해 상위 플랫폼 CSS와 충돌하지 않는다. 각 예시의 상태·코드·타임라인 anchor와 최종 Figma PC/MO/컴포넌트 출처를 제공한다.

가이드의 product·orderLine·색상 ID·가격/할인율은 준비된 fixture다. 캐러셀 확인을 위해 로컬 색상 이미지 4개를 반복한 고유 ID의 12개 옵션을 사용하며 실제 카탈로그 색상 12종이라고 주장하지 않는다. 하트는 예시별 로컬 상태, PC 색상 선택·Escape는 공통 ProductCard의 기존 UI다. 실제 가격·재고 판정과 요청·저장은 연결하지 않았다. code의 product/orderLine은 호출자가 준비하는 표시 모델이며 수량·삭제·배송조회·옵션 변경은 각 화면의 조합 책임이다.

Vertical은 OrderProductSummary의 cart/checkout, 주문 화면의 실제 OrderHistoryProduct를 사용한다. 주문 전용 파일에서 OrderHistoryProduct의 JSX·타입·스타일을 src/components/orders/OrderHistoryProduct.tsx로 이동하고 OrdersProducts·OrderDetails·가이드가 직접 import한다. forwarding export나 가이드용 상품 행 복제는 만들지 않았다. showAmount/imageSize·옵션 문자열·displayAmount 표시 계약과 기본 크기(standard PC88/MO96, claim PC96/MO64)는 유지한다. 주문 목록·상세·취소 상세의 PC/MO 이미지와 가로 넘침 없음도 확인했다. 가이드는 현재 공용 화면 구현을 표시하며 해당 화면의 별도 액션이나 주문 정책을 구현하지 않는다.

복수 프로모션의 구분선은 Panda Divider가 border-style:none으로 계산돼 사라지던 것을 공통 atoms/Divider로 교체하고 Badge 소유자의 명시적 토큰 배경 클래스로 표시한다. listing의 PC/MO에서 빨강 #E10F00·1.5×13px, history에서는 기존 Divider 기본 규격을 유지한다. 복수 라벨 순서·배지 색상 옵션·단일/빈 렌더링과 일반 Badge 계약을 보존한다.

검증: PC1421에서 탭 순서·10개 섹션·PC/MO 실제 글자/이미지 크기, 구분선 계산 스타일, 타임라인 이동, 코드 복사 성공 토스트, 하트 토글·호버·색상 선택·Escape를 확인했다. Form 탭 전환과 브라우저 뒤로 가기로 상품 타일 query 복귀를 확인했다. MO390은 PC 예시 비노출·Vertical 행 부모 안쪽 너비·clientWidth/scrollWidth 375px 동일이다. 실제 가이드 이미지의 로드 실패 0개를 확인했다. 변경 파일 ESLint·Prettier·Panda·Next 빌드의 타입 검사와 정적 페이지 145개 생성이 통과했다. 전체 lint는 별도 OrdersStatus.tsx의 미사용 returns 한 건으로 실패했다. 최종 인계 검토에서 page/공용 도메인 owner, 기존 폼 가이드 부품 재사용, 플랫폼·키보드·Panda·Next와 fixture 경계를 확인했다.

출처: 사용자 요청·위 최종 Figma 링크, ProductCardGuide.tsx·publishing-guide/page.tsx·Badge.tsx·ProductOptionList.tsx·OrderHistoryProduct.tsx·OrdersProducts.tsx·OrderDetails.tsx 작업 트리. 기존 index와 다른 채팅의 동시 변경은 보존했다. 기록: codex/gpt-6, 2026-11-03T06:44:42Z.

## 상품 타일 하트 위치와 Carousel NAV 보정 (2026-11-03)

사용자 첨부 실측 기준으로 listing 하트의 기본 버튼 padding(1px 6px)을 제거했다. 이미지 기준 실제 아이콘 경계를 PC 24×24px·top/right 16px, MO 19×19px·top/right 10px로 확인했다. PC 크기/여백과 MO 여백은 기존 sizes/spacing 토큰을 사용하며, 정확히 대응하는 토큰이 없는 MO 19px는 유지한다. history 18px와 다른 Wishlist 사용처의 기본 규격은 보존했다.

[Carousel NAV 1722:8430](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1722-8430)의 구조와 SVG를 읽어 ProductOptionList preview에 적용했다. chevron 대신 원본 6×10px caret SVG를 사용하고 오른쪽만 180도 회전한다. 371px 컨테이너는 6px 화살표·6px 간격·347px 옵션 영역·6px 간격·6px 화살표로 구성된다. 48px 썸네일과 2.5px 선택 바를 포함한 높이는 50.5px다. preview의 브라우저 스크롤바와 12px 하단 여백을 제거하고, history의 thin 스크롤바는 유지한다. 크기와 간격은 기존 토큰을 사용하며 2.5px 선택 바는 정확한 토큰이 없어 직접 지정한다.

실행 검증: PC 가이드에서 위 치수·스크롤바 none·선택된 검정 2.5px 바·이동 끝 scrollLeft 295px·이전 0px·키보드 Tab의 파란 2px 포커스 표시를 확인했다. 원본 SVG URL은 200으로 로드됐다. 실제 /products?gender=men&sort=popular에서 호버 전후 첫 6개 카드의 y/높이가 동일했다. MO390의 하트 실측과 clientWidth/scrollWidth 375px 동일도 확인했다. 변경 파일 ESLint/Prettier, Panda와 Next 빌드(타입 검사·정적 페이지 145개 생성)가 통과했다. SVG 교체 후 별도 typecheck도 실행했다. 최종 hoka-markup-handoff 검토로 기존 owner·Panda·플랫폼·키보드·표시 데이터 경계를 유지함을 확인했다.

출처: 사용자 첨부 이미지·위 Figma 노드, ProductCard.tsx·ProductOptionList.tsx·public/images/icon/product-carousel-caret.svg 작업 트리. 원본 SVG는 해당 Figma 왼쪽 caret 1722:8431 내보내기다. 기록: codex/gpt-6, 2026-11-03.

## 주문 상품 행 병합 통합 (2026-11-03)

`origin/pub-psh-1015`의 주문 화면을 로컬 상품 타일 가이드 작업과 통합했다. 원격 `OrdersProducts.tsx`의 상품 행 구현을 공용 `src/components/orders/OrderHistoryProduct.tsx`로 옮겨 주문 목록·상세·가이드에서 직접 재사용한다. 원격의 history 모드, showQuantity, statusText, onClick/cartAction 상호 배타 타입과 PC/MO 장바구니 표시를 유지한다. 앞선 가이드 기록의 standard PC88/MO96 크기는 병합 전 검증 이력이며 현재 history 기본 이미지는 PC/MO 96px, claim은 PC96/MO64다. 실제 서비스 연결은 추가하지 않았다.

출처: `src/components/orders/OrderHistoryProduct.tsx`, `src/app/mypage/orders/_components/OrdersProducts.tsx`, `OrderDetails.tsx`, `OrdersList.tsx` 작업 트리. 병합 후 TypeScript 검사와 Panda 생성은 통과했다. 이번 병합에서 브라우저 시각 검증은 수행하지 않았다.

## 관심·최근 본 상품 색상 NAV 캐러셀 통일 (2026-11-03)

사용자 후속 요청으로 ProductVariantSummary의 history 표시도 상품 목록 호버와 같은 ProductOptionList preview를 사용한다. PC/MO 모두 48px 썸네일·6px 간격·6×10px 원본 caret NAV·스크롤바 없는 가로 이동으로 통일했다. 앞선 history의 76px/34px 썸네일과 thin 스크롤바 기록은 이 변경 전의 검증 이력이다. ProductOptionList 자체의 history API는 보존하며, ProductCard history 호출만 기존 preview로 연결했다. 새 래퍼·캐러셀 복제·선택/서비스 계약은 추가하지 않았다. 선택 콜백 없는 preview는 기존 표시 전용 썸네일을 유지하고, 옵션 행에 group/Tab 포커스를 제공해 방향키 이동도 유지한다.

검증: 가이드 PC1421에서 카드 260px·옵션 viewport 236px·12개 총 폭 642px·다음 이동 216px·끝 406px·이전 0px, 키보드 방향키 이동을 확인했다. MO390에서는 카드 183.5px·안쪽 옵션 viewport 140px·다음 108px·이전 0px, clientWidth/scrollWidth 375px 동일이다. 실제 /mypage/wishlist의 PC/MO 6개 타일 모두 NAV가 표시되고 가로 넘침이 없다(PC1406px, MO375px). 변경 파일 ESLint·Prettier, Panda 생성과 typecheck가 통과했다. hoka-markup-handoff 검토에서 기존 ProductVariantSummary/ProductOptionList 소유권·Panda·플랫폼·키보드와 표시 데이터 경계를 유지했다.

출처: 사용자 브라우저 댓글, src/components/common/molecules/ProductCard/ProductCard.tsx·ProductOptionList.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-03.

2026-11-03 커밋 구성: 위 상품 타일 가이드·Vertical 재사용 및 주문 상품 행 공용화를 가이드 추가 커밋으로 분리한다. 전체 ESLint와 typecheck를 최종 작업 트리에서 다시 실행해 통과했다.

## 상품 타일 가이드의 실제 화면 적용과 정보 영역 재사용 (2026-11-03)

사용자 요청으로 Product Tiles 사용처와 남은 상품 요약 마크업을 조사했다. 이미 공통 타일을 사용하는 홈 Best sellers, 상품 목록·검색, 상품 상세/러닝 세션 추천, 관심상품·최근 본 상품과 모바일 장바구니·주문서·주문 내역은 기존 owner와 표시 옵션을 유지한다. 아래 남은 중복 영역은 같은 공통 컴포넌트로 연결했다.

| 적용 화면                         | 공통 표시 소유자                             | 유지하는 화면 책임                                               |
| --------------------------------- | -------------------------------------------- | ---------------------------------------------------------------- |
| 장바구니 추천·주문 완료 추천      | ProductCard showcase, 기존 compact는 history | 추천 순서·href·이미지·목록 rail과 스크롤 버튼                    |
| PC 장바구니 상품 행               | OrderProductSummary cart                     | 체크·수량·관심 상태·옵션변경 및 별도 가격 열·품절 표시           |
| 마이페이지 최근 주문 요약         | OrderProductSummary                          | 준비된 가격 문자열·상태·모바일 New/활동 정보·캐러셀              |
| 리뷰 목록                         | OrderProductSummary content 슬롯             | 구매일·별점·리뷰 본문·작성/수정 버튼·기존 PC/MO 이미지 크기      |
| 재입고 알림 상품                  | OrderProductSummary content 슬롯             | 상품명·신청일·알림 상태·취소 확인 UI, PC96/MO64px 이미지         |
| 취소·반품 신청 상품               | OrderHistoryProduct claim                    | 선택 key·수량 초안·사유·상세 입력, PC96/MO64px 이미지            |
| 문의 주문상품 선택                | OrderProductSummary                          | 주문/상품 선택·확장·개별 ID, PC76/MO64px 이미지                  |
| 상품 상세의 썸네일 없는 제목/가격 | ProductIdentity detail                       | h1·PC36/MO28px 제목·가격·배지·사용 목적, 리뷰/공유/관심상품 액션 |

런칭 캘린더는 출시일·알림 액션·crop이 포함된 전용 카드이므로 ProductCard로 대체하지 않는다. 상품 상세의 큰 이미지 갤러리·선택한 옵션 목록도 해당 화면 소유권을 유지한다. 기존 서비스 요청·저장·업무 계산을 추가하거나 목 데이터를 운영 응답으로 추론하지 않았다.

ProductCard는 실제 사용하는 최소 표시 모델(id/name/price/primaryImage와 선택적 메타데이터)을 받는다. 추천을 위해 임의 category·재고·활동·스펙을 채우지 않으며 미제공 정보는 렌더링하지 않는다. 선택적 href는 원래 추천 링크를 보존하고 기존 호출의 /products/{id} 기본 링크는 유지한다. OrderProductSummary에는 기존 owner의 typed imageSize·optionAction·표시 금액 문자열과 content 대체 슬롯을 추가했다. content와 기본 텍스트 생성 props는 상호 배타 타입이며 이미지·프레임만 공유하고 리뷰/신청일의 화면별 메타데이터는 호출자가 소유한다. 미제공 금액은 0원으로 만들지 않는다. 대응하는 64/80/96px는 sizes 토큰이며 정확한 토큰이 없는 76/88px는 원래 값을 유지한다. 이미지 sizes는 명시적 플랫폼 context와 실제 고정 크기에서 정한다. OrderHistoryProduct의 이미지 크기 덮어쓰기도 해당 prop으로 옮겨 inline 이미지 크기와 충돌하지 않게 했다.

ProductIdentity는 기존 ProductDetailsIdentity를 공용 export로 전환한 소유자다. 기본 listing/showcase/history의 표시와 가격 컴포넌트를 유지하고 detail 모드는 기존 상품 상세 제목·메타·가격을 그대로 맡는다. orderDate·optionText·applicationDate가 있는 구성도 같은 식별 정보 소유자에서 표시한다. 옵션 선택·좋아요·수량 등의 상태를 새 표시 컴포넌트에 복제하지 않았다. 각 데이터/서비스 경계 주석은 실제로 전달하는 표시 모델과 미연결 요청 책임을 구분한다.

검증: PC1421/MO390에서 장바구니·주문완료·마이페이지·리뷰 ready/written·재입고 알림·취소/반품 신청·문의 주문상품 선택·상품 상세·가이드의 실제 텍스트/이미지 규격과 가로 넘침 없음을 확인했다. MO 문의는 기존 full-screen dialog가 소유하며 main 부재를 화면 누락으로 판단하지 않았다. 장바구니 체크 true·하트 true·수량 1→2, 리뷰 작성 dialog 열기, 문의 주문 선택과 개별 체크 해제, 열린 취소 신청의 모바일 resize 시 64px 이미지 유지도 확인했다. 실제 상품 상세의 제목은 PC36px/MO28px·900이다. 캐러셀/선택/요청 state owner와 기본 호출부는 유지했다. 전체 ESLint·typecheck·Panda와 Next 빌드의 145개 정적 페이지 생성이 통과했다. 최종 인계 검토에서 컴포넌트 소유권·기존 props와 상호 배타 슬롯·Panda·Next Image·명시적 플랫폼·키보드·fixture 경계를 점검했다.

출처: 사용자 요청, 위 working_tree_sources에 추가한 공통 컴포넌트와 화면 소스 작업 트리. 기록: codex/gpt-6, 2026-11-03. 외부 API 연결/저장·실패/재시도 구현은 이번 표시 재사용의 범위가 아니다.

## 상품 타일 가이드의 상세 정보와 전체 데이터 예시 (2026-11-03)

가이드에 ProductIdentity detail의 PC/MO 예시를 추가했다. 썸네일·옵션 선택·공유 액션을 제외한 상품 상세의 실제 정보 컴포넌트와 복사 코드를 보여 준다. 상품 상세와 같은 h1 의미·PC/MO 글자 크기·가격 표시를 사용한다.

[전체 표시 인스턴스 1710:7424](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1710-7424)와 [원본 Mo-Product Details 1710:4920](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0?node-id=1710-4920)의 구조·스타일·표시 옵션을 읽어 전체 데이터 예시를 추가했다. 사용자 후속 요청대로 소개 다음 최상단과 우측 바로가기 첫 항목에 둔다. 제공된 원본이 모바일 컴포넌트이므로 PC 디자인을 임의로 만들지 않고 고정 mobile context의 190px 예시를 표시한다.

전체 데이터는 빨강 Best | Exclusive·2026.08.18 구매·All Gender/Speedgoat 7 GTX·레귤러/브라운/235/1개 옵션·280,000원 정상가/20%/240,000원 판매가·2026.05.22 신청일·활동 태그·34px 색상 썸네일 5개·4.5점/리뷰 본문·옵션변경/관심상품·장바구니 담기·환불완료를 모두 표시한다. 6px root 간격, 본문14px·가격13px·태그/리뷰12px·별16px/4px 간격·아이콘14px와 원본의 163px swatch viewport를 기존 토큰 및 정확한 예외값으로 사용한다. 이미지 파일은 기존 로컬 fixture이며 원본의 상품/업무 ID에 따라 추론하지 않는다.

공통 상품 정보와 옵션, 리뷰, 관심상품, 버튼을 조합한 가이드용 예시와 복사 코드를 제공한다. 서로 다른 화면의 표시 항목을 함께 확인하는 용도이며 하트는 로컬에서 전환된다. 기존 검수에서 190px 너비·6px 간격·가격 13px·썸네일 34px 5개·전체 텍스트와 코드 복사 및 하트 전환, 상세 정보 예시의 이미지 0개를 확인했다.

2026-11-17 갱신. 모바일 상품 타일 가이드와 마이페이지의 작성한 리뷰 목록은 가이드의 기존 별점과 본문 표시를 `ProductReviewSummary`로 공유한다. 마이페이지에서는 `OrderProductSummary`의 선택적 `rating`과 `review`로 전달하며, 별점과 본문은 상품 정보 아래에 상품명 시작선에 맞춰 표시한다. 출처: `src/components/common/molecules/OrderProductSummary.tsx`, `src/components/common/molecules/ProductCard/ProductReviewSummary.tsx`, `src/app/publishing-guide/_components/ProductCardGuide.tsx`, `src/app/mypage/reviews/_components/ReviewsContent.tsx` 작업 트리.

상품 타일 가이드의 마이페이지 작성 리뷰 예시는 `OrderProductSummary`를 직접 사용하며 PC·모바일 사용 코드와 전체 화면 링크를 제공한다. 리뷰 목록은 리뷰 화면이 소유한다. 출처: `src/app/mypage/reviews/_components/ReviewsContent.tsx`, `src/app/publishing-guide/_components/ProductCardGuide.tsx` 작업 트리, 2026-11-17.

출처: 위 사용자 지정 Figma 두 노드, ProductCardGuide.tsx·ProductCard.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-03.

## 런칭 캘린더 디자인 미확정 상태 반영 (2026-11-03)

사용자 재확인으로 런칭 캘린더의 활성 IA 159~162(메인·Feed·Coming·In-stock)를 PC 디자인 수정예정(revision-planned), MO 디자인 미수급(missing), PC/MO 퍼블리싱 수정(revision)으로 변경했다. 앞서 PC 프레임 존재와 RUN Club 패턴 적용을 근거로 표시한 수급/완료 기록보다 이번 사용자 확정값을 우선한다. 기존 화면·상태 URL·파일 연결은 유지하며 삭제된 키즈 IA 163~165의 삭제 표시를 복구하지 않는다. getScreenProgress의 네 항목 반환값과 기존 상태 테스트 10개, 변경 파일 ESLint·서식을 확인했다. 브라우저 시각 검증은 재실행하지 않았다. 출처: 사용자 브라우저 댓글, src/app/screen-index/screenProgress.ts 작업 트리. 기록: codex/gpt-6, 2026-11-03.

## 모바일 fullWidth 버튼 최대 너비 (2026-11-04)

- `src/components/common/atoms/Button.tsx` 작업 트리: 기존 `fullWidth` 옵션에 `--button-full-width-mobile-max-width: 375px`를 정의하고 `_mobile`에서만 해당 변수로 `max-width`를 제한한다. 부모가 더 좁으면 기존 `width: 100%`를 따르며 PC와 일반 버튼의 너비는 유지한다. ButtonLink도 기존 공통 Button 경로를 따른다.
- ESLint·Prettier 검사를 통과했고 생성 CSS의 `.platform-mobile` 최대 너비 규칙을 확인했다. 브라우저 시각 검증은 수행하지 않았다.

## 개발자 변경 이력 로딩 (2026-11-04)

`/wh`의 최초 조회는 경로 전용 `loading.tsx`에서, 새로고침은 기존 화면 내부에서 도트 매트릭스 상태를 표시한다. 열별 도트 막대의 높이 변화는 Dot Matrix Sound Bars를 참고했으며 움직임 줄이기 환경에서는 정적이다. 공통 쇼핑 화면의 로딩 스타일은 변경하지 않았다. 출처: 위 세 작업 트리 파일과 `panda.config.ts`, [Dot Matrix](https://dotmatrix.zzzzshawn.cloud/). 기록: codex/gpt-6, 2026-11-04T00:39:56Z.

## 파일 diff 요약 로딩 (2026-11-04)

`/wh`의 파일 요약 콜아웃은 요청 중 Tripod Handoff 도트 로더와 분석 중 문구를 표시한다. 원본은 [Dot Matrix](https://dotmatrix.zzzzshawn.cloud/)이며 움직임 줄이기 설정에서는 정지한다. 작업 트리 출처: `src/app/wh/_components/FileSummary.tsx`, `panda.config.ts`. 기록: codex/gpt-6, 2026-11-04T01:01:23Z.

## 변경 이력 로더 키프레임 분리 (2026-11-04)

`/wh`의 Sound Bars와 파일 diff 요약 Tripod Handoff 키프레임은 `src/app/wh/_components/work-history-animations.css`에서 정의하고 각 컴포넌트가 불러온다. 그 외 컴포넌트 스타일은 Panda CSS를 유지한다. 기존 `panda.config.ts`에 추가했던 두 키프레임은 제거했다. 출처: 위 CSS와 `WorkHistoryLoading.tsx`, `FileSummary.tsx` 작업 트리. 기록: codex/gpt-6, 2026-11-04T01:20:43Z.

## Font Awesome 교체용 Figma SVG 준비 (2026-11-03)

`public/images/icon/svg/`에 현재 사용하는 Font Awesome 35종의 대응 SVG를 내려받았다. 출처는 HOKA design system v1.0 (`0dCBZJvU7aacxImQTV843M`)의 Icons `262:7807` / FontAwesome Icons `296:9192`다. Regular/Solid 이름을 대응하고 각 variant 노드를 SVG로 export했다. 원본 파일은 도형·fill·크기·viewBox를 수정하지 않았다. 파일별 기존 fa 이름과 Figma 노드 링크는 [대응표](../../public/images/icon/README.md)에 기록한다. 서비스 화면의 React 호출부·Font Awesome 의존성은 그대로이며, 교체는 별도 작업이다. 현재 설치된 패키지와 Figma의 도형 버전 동일성은 보장하지 않으므로 교체 시 PC/MO 크기·여백·색상 검증이 필요하다.

검증: 35개 파일 모두 비어 있지 않은 SVG XML이고 viewBox·root 크기를 갖는다. 32개는 18×18, circle-info와 star 두 상태는 16×16이다.

브라우저에서 35개 SVG를 한 화면에 표시해 형태를 확인했고 이미지 로딩 실패는 0개였다. 일부 export에는 밝은 배경이 보이므로 추후 mask 교체 전에 배경 포함 여부를 확인한다.

## 아이콘 가이드 SVG 이름 대응 (2026-11-04)

IconGuide의 Font Awesome 영역 35개 카드는 다운로드한 Figma SVG 미리보기와 사용 코드를 제공한다. 기존 코드 이름(예: faUser), Font Awesome 정식 이름·variant(user / Regular), SVG 파일명(user-regular.svg)을 함께 표시하고 파일 다운로드 링크를 제공한다. 서비스 화면의 기존 Font Awesome 호출부는 아직 유지한다. 출처: `src/app/publishing-guide/_components/IconGuide.tsx`, `public/images/icon/svg/README.md` 및 해당 SVG 파일. 기존 아이콘 탭과 목차 ID는 유지한다. Panda 생성 통과; 전체 타입 검사는 기존 .next/types의 삭제 라우트 참조 오류로 미통과이며 새 소스 오류는 없었다.

## 기존 SVG의 Font Awesome 이름 안내 (2026-11-04)

IconGuide의 기존 SVG 42개와 폼 상태 10개에 origin 표시를 추가했다. 26개는 Figma FontAwesome Icons의 Regular/Solid export와 로컬 SVG path 또는 크기 정규화한 도형 대조로 이름·스타일을 기록했다. 예: gift/party-horn/medal/clock-nine/ruler-horizontal Regular, filter.svg는 sliders Regular, sort-down Solid. 별점 반 개는 star-half-stroke의 두 variant 도형이 같아 스타일 구분을 보류한다. SVG 레이어명으로 확인한 check·bell·bag-shopping과 그 외 후보는 variant 미확인을 표시한다. 인증 그림·브랜드 로고·폼 조합·말풍선 화살표에 Font Awesome 이름을 임의로 부여하지 않는다.

Figma 파일 0dCBZJvU7aacxImQTV843M의 Icons 262:7807 / FontAwesome Icons 296:9192에서 기존 메타데이터 및 이번에 받은 60개 후보 variant 원본을 대조했다. 조회 도중 Figma 도구 호출 한도에 도달해 추가 원본 확인이 필요한 항목은 가이드에 명시했다. 원본 에셋·코드 사용법·서비스 화면은 변경하지 않았다. 출처: IconGuide.tsx와 public/images/icon, header, launch-calendar의 기존 SVG.

2026-11-04: IconGuide의 멤버십 카드만 darkPreview 옵션으로 미리보기 배경을 black.60으로 표시한다. 밝은 원본 SVG와 배경의 대비를 확보하며 원본 아이콘 색상·서비스 화면은 유지한다. 출처: src/app/publishing-guide/_components/IconGuide.tsx.

## 아이콘 미리보기 명도 대비 (2026-11-04)

IconGuide의 previewBackground 옵션으로 멤버십·네이버·알림 신청됨·발매 알림·발매 시간·말풍선 화살표·checkbox/radio 비활성 두 상태씩, 총 10개 배경을 지정한다. 원본 도형 색과 기본 #F3F3F3 배경을 대조했으며 어두운 미리보기는 파란 발매 시간을 포함해 모두 #4D4D4D로 통일한다. 흰색·#F7F7F9·#B3B3B3의 대비는 진회색에서 각각 8.45·7.90·4.03:1이다. 파랑 #009DFF는 진회색에서 2.93:1이며 사용자 요청에 따라 다른 어두운 카드와 배경을 통일했다. 원본 SVG·mask 색·서비스 UI는 유지한다. 배경은 표시 fixture에서 지정하며 런타임 SVG 분석이나 색상 자동 판정은 추가하지 않는다. 출처: IconGuide.tsx, 기존 SVG fill/stroke, panda.config.ts의 surface.subtle·black 토큰.

## 이름 기반 SVG 아이콘 통합 (2026-11-04)

공통 `atoms/Icon.tsx`는 필수 `name`으로만 SVG를 선택한다. 경로·기본 image/mask 모드는 같은 atoms의 `Icon.assets.ts`가 소유하고 IconAssetName 타입으로 이름을 검사한다. 기존 src/fontAwesomeIcon API와 src/icons의 별도 레지스트리·barrel을 제거했다. 단색 SVG는 currentColor 또는 color 토큰을 따르고 상태·다색 SVG는 원본색을 유지한다. size 기본 16px, mask 개별 재정의, carousel 방향과 두 CSS 색상 변수, 장식/의미 아이콘 접근성은 유지한다.

Figma에서 받은 35종은 캔버스 배경·컴포넌트 테두리를 제거하고 도형과 viewBox를 보존했다. 기존 FA 호출, 파일 경로 호출, 폼 상태 이미지, 알림 mask와 화면 전용 인라인 도형을 모두 name으로 옮겼다. 달력은 네이티브 date 입력 위 pointer-events 없는 SVG로 표시해 기존 달력 선택을 유지한다. 로고·국기·콘텐츠 이미지·배경 장식은 해당 이미지 책임에 남긴다. 가이드의 다운로드·기존 fa 명칭은 유지하고 복사 코드를 name API로 갱신했다. 이전 준비 단계의 “서비스 호출부 유지/미교체” 기록은 이 변경으로 대체된다.

출처: src/components/common/atoms/Icon.tsx, Icon.assets.ts, Checkbox.tsx, Radio.tsx, src/context/ShopShell.tsx, src/app/publishing-guide/_components/IconGuide.tsx, public/images/icon/svg/README.md 및 각 호출부 작업 트리.

검증: SVG 135개(등록 이름 138개)의 경로와 XML 파싱을 확인했고 Figma 35종의 캔버스 fill 제거를 검사했다. 변경 TS/TSX ESLint 및 핵심 파일 Prettier, Panda 생성, screen-files 생성, okf:check를 통과했다. Ego에서 PC/375px 가이드 표시, 16/18/24px 치수, 단색 색상, SVG 미리보기 54개 mask 요청 HTTP 200 및 깨진 이미지 없음, 폼 12개 상태 이미지 16px, 비밀번호 표시 전환·체크박스 상태 전환을 확인했다. 모바일 가이드/폼의 가로 넘침이 없었다. 전체 typecheck는 기존 .next/types의 삭제된 라우트 참조 오류로 미통과이며 src 진단은 없었다. 모든 서비스 화면의 픽셀 비교를 완료했다는 뜻은 아니다. 패키지 정리 후 기존 개발 서버를 재시작했다.

## 아이콘 디렉터리 평탄화 (2026-11-04)

public/images/icon 하위 폴더를 제거하고 SVG 133개를 루트에 모았다. 파일 바이트와 image/mask 모드·크기는 보존하고 이름과 경로만 변경했다. navigation/chevron-right.svg는 기존 루트 파일과 충돌해 navigation-chevron-right.svg로 구분했다. 비슷한 도형 통합은 아직 하지 않는다. 공통 Icon.assets.ts, 모든 name 호출, 동적 폼/소셜/툴팁 이름과 가이드 다운로드를 함께 갱신했다. 출처: src/components/common/atoms/Icon.assets.ts, public/images/icon/README.md 및 관련 호출부.

검증: SVG 133개 XML·등록 경로와 하위 폴더 없음, 이동 109개 파일 바이트 동일성 및 새 URL HTTP 200을 확인했다. 변경 소스 ESLint, screen-files, okf:check, 폼 테스트 47개를 통과했다. 전체 typecheck는 기존 .next/types 삭제 라우트 참조 오류만 남고 src 진단은 없다. 이번 경로 변경에서 브라우저 시각 검증을 별도로 반복하지 않았다.

## Font Awesome 공식 이름 적용 (2026-11-04)

Figma FontAwesome Icons 296:9192의 현재 메타데이터와 기존 variant 대조 자료를 기준으로 용도 이름을 공식 아이콘 이름으로 바꿨다. 확인된 스타일은 -regular/-solid로 구분하고 미확정 스타일은 기본 공식 이름을 유지한다. bag-shopping/notification-bag, fa-plus/filter-collapsed, close/tag-delete/catalog-filter-close/fa-xmark, fa-ruler-horizontal/ruler 등은 같은 자산을 공유한다. 크기는 size, 흰색·회색·파란색은 color로 유지한다. 인증 일러스트·브랜드·폼 상태 조합과 전용 도형은 임의 FA 이름을 붙이지 않는다. Icon.assets.ts는 인증 그림의 image 모드를 유지한다. 가이드 중복 예시는 사용처·코드를 합쳤다. 출처: public/images/icon/README.md, Icon.assets.ts, IconGuide.tsx 및 Figma 파일 0dCBZJvU7aacxImQTV843M. bag-shopping Regular 296:12131, basket-shopping Regular 296:13966, circle-star Solid 296:16623은 이번 디자인 컨텍스트 export를 사용했다.

검증: 변경 소스 ESLint·Prettier, Panda 생성, screen-files, 폼 테스트 47개를 통과했다. 등록 경로 126개와 SVG 124개의 파일·XML을 확인했다. Ego PC 가이드에서 mask SVG 65종 요청 성공·깨진 이미지 없음·장바구니 카드 1개와 멤버십 흰색을 확인했고, 375px 헤더가 bag-shopping-regular.svg를 20px로 사용하는 것과 가로 넘침 없음을 확인했다. 전체 typecheck는 기존 .next/types 삭제 라우트 참조 오류만 남고 src 진단은 없다.

## Icon 기본 색상 표기 생략 (2026-11-04)

Icon의 기본값과 같은 color="currentColor"를 실제 호출부와 IconGuide 미리보기·복사 코드에서 제거했다. 내부 기본값과 명시적인 다른 색상은 유지하므로 렌더링은 동일하다. 출처: IconGuide.tsx, ProductDetailContent.tsx, SizeSelector.tsx.

## 아이콘 색상 토큰 사용 (2026-11-04)

Icon 호출부와 가이드 복사 코드의 HEX 색상을 동일 값의 Panda 토큰으로 교체했다: #B3B3B3 → black.40, #F7F7F9 → black.10, #009DFF → blue.100. 색상 값과 상태 전환은 유지한다. 출처: panda.config.ts, IconGuide.tsx, LaunchCalendarContent.tsx, LaunchCalendarDetail.tsx, ShopShell.tsx.

## 기본 mask prop 생략 (2026-11-04)

레지스트리의 기본 mode가 mask인 돋보기·하트·장바구니·바구니·sort-down 호출에서 중복 mask prop을 제거했다. IconGuide/ButtonGuide의 미리보기·복사 코드에도 적용했다. mask={false}인 원본색 예외와 Icon 내부의 기본 모드 판정은 유지한다. 출처: Icon.assets.ts, Wishlist.tsx, Dropdown.tsx, ShopShell.tsx, IconGuide.tsx, ButtonGuide.tsx.

## Icon mask 재정의 옵션 제거 (2026-11-04)

푸터 국가 선택 화살표를 color="black.10"으로 전환하고 마지막 mask={false} 호출을 제거했다. IconProps의 mask와 호출부 재정의 분기를 삭제했다. 단색/원본색 렌더링은 Icon.assets.ts의 mode로만 결정하며 실제 CSS mask 렌더러는 유지한다. 가이드의 개별 mask 지정 안내도 제거했다. 출처: Icon.tsx, ShopShell.tsx, IconGuide.tsx. 이전 기록의 mask 재정의 계약은 이 변경으로 대체한다.

## 가이드 복사 코드 중복 제거 (2026-11-04)

퍼블리싱 가이드 전체의 정적 코드 문자열 123개를 검사했다. IconGuide의 6개 코드 블록에서 중복 import 6개와 동일 JSX 예시 2개를 제거했다. 크기·색상이 다른 예시는 유지하며 각 코드 블록의 동일 import는 한 번만 표시한다. 출처: src/app/publishing-guide/_components/IconGuide.tsx 및 가이드 전체 문자열 검사.

## 아이콘 가이드 색상 안내 문구 (2026-11-04)

IconGuide의 단색 SVG/CSS mask 안내를 “color로 색상 변경 가능”으로 통일하고 사용 예시 제목을 “아이콘 색상 지정”으로 정리했다. 내부 렌더링은 변경하지 않는다. 출처: src/app/publishing-guide/_components/IconGuide.tsx.

## Icon 속성 표기 순서 (2026-11-04)

Icon 사용처와 가이드 복사 코드는 name → size → color 순서로 적고 나머지 속성을 뒤에 둔다. 생략된 기본값은 추가하지 않으며 spread 경계의 덮어쓰기 순서는 보존한다. 표시 값·동작은 변경하지 않는다. 출처: src의 Icon 사용처 및 src/app/publishing-guide/_components/IconGuide.tsx.

## 아이콘 가이드 카드 설명 간소화 (2026-11-04)

아이콘 카드에는 name을 한 번, Font Awesome 이름과 스타일을 한 줄로 표시한다. 중복 등록 이름·파일명·다운로드 링크를 제거하고 asset 메타데이터를 origin에 통합했다. 프리뷰·사용처·코드 복사는 유지한다. 출처: src/app/publishing-guide/_components/IconGuide.tsx.

## 아이콘 분류와 스타일 비교 배치 (2026-11-04)

아이콘 가이드와 공통 데이터에서 생성되는 타임라인을 사용법 → 화살표·방향 → 기본 동작 → 상태·안내 → 사물·기호 → 폼 상태 → 브랜드·커스텀 순으로 변경했다. 각 그룹은 공식 기본 이름순으로 정렬하고 Regular 다음 Solid를 배치한다. 두 스타일은 2열 묶음으로 렌더링해 행이 갈라지지 않으며, PC 3열 그리드에서는 두 칸, 모바일에서는 한 행을 사용한다. 기존 84개 예시·코드·프리뷰는 유지했다. 출처: src/app/publishing-guide/_components/IconGuide.tsx.

검증: ESLint·Prettier·Panda 생성·OKF 검사 통과. Ego에서 타임라인 7개 항목과 대상 섹션 이동을 확인했다. PC·375px 모바일에서 Regular/Solid 9쌍의 같은 행/좌우 순서와 가로 넘침 없음을 확인했다. 전체 typecheck는 기존 .next/types 삭제 라우트 참조 오류만 남고 src 진단은 없다.

2026-11-04: IconGuide 색상 예시의 “색상 토큰 또는 CSS 색상” 안내도 “color로 색상 변경 가능”으로 통일했다. 표시 문구만 변경했다.

## Chevron down Regular 통일 (2026-11-04)

사용자 확인에 따라 chevron-down은 Regular만 사용한다. Figma 296:11741의 18×18 원본을 chevron-down-regular.svg로 저장하고 기존 chevron-down 및 chevron-down-solid 파일·등록을 제거했다. 가이드 Solid 예시를 제거하고 실제 사용처·코드·README를 갱신했다. 이전 13×8 전용 도형의 높이 재정의는 제거해 size로 원본 비율을 유지한다. 다른 이름의 아이콘 스타일은 이번 범위에 포함하지 않는다. 출처: Icon.assets.ts, IconGuide.tsx, ProductListingPage.tsx 및 chevron-down 사용처.

검증: 변경 파일 ESLint·Prettier, screen-files·OKF 검사 통과. 소스와 에셋 목록에서 이전 chevron-down 및 Solid 참조가 없음을 확인했다. Ego 가이드에서 Regular 카드 1개·Solid 예시 없음과 원본 표시를 확인했다. 전체 typecheck는 기존 .next/types 삭제 라우트 참조 오류만 남고 src 진단은 없다.

## 모달 닫기 아이콘 Regular 적용 (2026-11-04)

사용자 확인에 따라 공통 ModalDialog 헤더의 닫기 아이콘을 xmark-solid에서 xmark-regular로 변경했다. 크기 16px와 색상 상속, 버튼 접근성·닫기 동작은 유지한다. 출처: src/components/common/layouts/ModalDialog.tsx.

## 2026-11-04 — 디자인팀 UI 아이콘 원본 등록

Figma 디자인팀 UI 아이콘 5개 세트(296:25392, 296:25425, 298:25555, 298:25560, 298:25567)의 SVG 27개를 원본 그대로 등록했다. SVG 캔버스는 16×16이며 24px 버튼 프레임과 구분한다. 공통 모달 닫기에는 Action Buttons의 기본 xmark를 16px로 적용했다. 다른 화면과 상태 버튼은 사용 위치 확인 후 연결한다.

장바구니 옵션 변경은 ModalDialog의 footerProps.desktopContentOffset으로 데스크탑 버튼을 오른쪽 콘텐츠 열에 맞춘다. 왼쪽 이미지 300px와 열 간격 32px를 전달하며 모바일은 기존 푸터 배치를 따른다. 출처: CartDialogs.tsx, ModalDialog.tsx, ModalGuide.tsx.

장바구니 옵션 변경 및 모달 가이드의 확인 액션은 Figma 1985:76300 기준 데스크탑 180×48px, 버튼 간격 8px, 본문과 40px, 하단 24px를 적용한다. 공통 확인 액션의 buttonProps로 Tall 규격을 전달한다. 출처: CartDialogs.tsx, ModalDialog.tsx, ModalGuide.tsx.

디자인팀 UI 아이콘 27개를 비교해 색상만 다른 14개를 제거하고 13개 SVG로 정리했다. 단색 액션·방향 아이콘은 Icon color로 색상을 지정한다. Echo 배너 화살표는 기본·호버 도형이 달라 각각 유지한다. 출처: public/images/icon/hoka-*.svg, Icon.assets.ts, IconGuide.tsx.

흰색 방향 아이콘은 원과 방향 도형을 포함한 24px SVG 4종으로 등록했다. Icon이 이미지에 그림자를 자동 적용해 24px 바깥으로 표시한다. 출처: Icon.tsx, Icon.assets.ts, IconGuide.tsx.

디자인팀 원형 방향 아이콘 이름을 circle로 변경하고 방향·액션·배너 35개 상태를 개별 복사 카드로 표시했다. 단색은 color, 원형 배경을 포함한 조합은 24px SVG로 표시한다. 출처: IconGuide.tsx, Icon.assets.ts.

폼 상태 8개와 별점·쇼핑백·계정·장바구니 아이콘을 디자인팀 섹션에 배치하고 hoka- 등록 이름·파일명·호출부를 일치시켰다. 기존 SVG 도형을 유지하고 알림 수는 ShopShell의 배지 조합을 사용한다. 출처: IconGuide.tsx, Icon.assets.ts, ShopShell.tsx.

디자인팀 xmark와 plus는 기존 Regular SVG와 도형을 대조해 hoka-action-xmark-regular·hoka-action-plus-regular로 명명했다. 원형 조합도 같은 접미사를 포함한다. 디자인팀 커스텀 또는 출처 스타일 미확인 도형에는 임의 접미사를 부여하지 않는다. 출처: Icon.assets.ts, IconGuide.tsx, ModalDialog.tsx 및 public/images/icon SVG.

원형 배경이 포함된 디자인팀 아이콘은 이름 끝에 -circle을 붙인다. 방향·스타일·상태는 그 앞에 둔다. 예: hoka-nav-chevron-right-circle, hoka-action-plus-regular-active-circle. 출처: Icon.assets.ts, IconGuide.tsx 및 SVG 파일.

Dropdown과 FormField의 16px 정보 아이콘을 circle-info-regular로 통일했다. Solid 호출부를 확인한 뒤 미사용 SVG와 등록·가이드 항목을 정리했다. 출처: Dropdown.tsx, FormField.tsx, Icon.assets.ts, IconGuide.tsx.

기본·상품 목록 하단 시트의 닫기 버튼과 아이콘은 24px로 표시한다. 출처: BottomSheet.tsx.

닫기·삭제의 기존 Solid xmark 호출 9곳을 디자인팀 hoka-action-xmark-regular로 통일했다. 각 호출의 14·16·18·24px 크기는 유지하고 Solid SVG·등록·가이드 항목을 제거했다. 출처: IconGuide.tsx와 관련 화면 호출부.

주문상품 조회 더하기를 디자인팀 hoka-action-plus-regular로 변경했다. 16px 원본 도형을 중앙에 유지하고 SVG 캔버스를 여백 포함 24px로 맞췄다. 가이드에도 24px를 적용하고 미사용 Solid 더하기 에셋을 제거했다. 출처: InquiryOrderLookup.tsx, IconGuide.tsx, Icon.assets.ts.

선택 태그 삭제에 사용하던 여백 포함 24px xmark Regular SVG를 hoka-action-xmark-regular 원본으로 채택했다. 기존 Regular 호출과 가이드 복사 코드를 같은 이름으로 통일하고 화면별 size 값은 유지한다. 출처: Icon.assets.ts, IconGuide.tsx, public/images/icon/hoka-action-xmark-regular.svg.

Figma Navigational Buttons(296:25392)와 Action Buttons(296:25425)의 기본·원형 예시를 여백 포함 24px로 통일했다. 기본 방향·빼기 SVG는 내부 16px 도형을 중앙에 유지한다. 회색 카드는 제거하고 단색 회색은 color 토큰으로 안내한다. 출처: IconGuide.tsx 및 Icon.assets.ts.

방향 아이콘은 Figma 순서대로 우·좌·상·하 열과 기본·회색·흰 원·흰 원 회색 행으로 배치한다. 24px 기본 SVG와 원형 SVG의 내부 경로·배치를 공유하며 원형 회색은 Icon color로 글리프만 변경한다. 출처: IconGuide.tsx, Icon.tsx, Icon.assets.ts.

디자인팀 빼기와 상하좌우 chevron은 Figma Regular 도형에 대응해 -regular를 명시한다. 원형 이름은 -regular-circle 순서를 사용한다. 24px SVG의 도형과 여백은 유지한다. 출처: Icon.assets.ts, IconGuide.tsx, Figma 296:24896·296:13816·296:11741.

## 보고서 메뉴·화면 식별 (2026-11-05)

보고서에 파일별 메뉴 / 화면 열을 추가한다. 직접 소유 IA 경로와 상품 공통 목록/상세 이름, STATE URL(query/hash 포함)을 표시하며 여러 소유 경로는 모두 보존한다. 소유 화면 없는 공용 파일은 공통 UI·영향 가능 화면, 미연결 설정/에셋은 화면 외 공통으로 구분한다. 담당자/요약 rowspan과 기존 날짜·담당자 URL 동작은 유지하고 공유 Markdown208행 및 스킬 출력 계약도 같은5열로 갱신한다.

출처: src/app/screen-index/screenChangeHistory.ts, src/app/screen-index/_components/IaStructurePage.tsx, tests/main-change-history.test.mjs 및 hoka-main-change-report 스킬 작업 트리. 기록: codex, 2026-11-05T01:11:42.851Z.

## 2026-11-05 — 닫기 아이콘과 가이드 배경

아이콘 가이드 미리보기 배경을 #D4D4D4로 통일했다. 장바구니 상품 삭제와 공통 모달 닫기에 여백 포함 20px 디자인팀 SVG hoka-action-xmark-regular-20을 등록하고 적용했다. 출처: IconGuide.tsx, CartProductSection.tsx, ModalDialog.tsx, Icon.assets.ts.

## 공통 캐러셀과 가이드 (2026-11-05)

홈 전용 이름의 HomeCarouselSection을 공통 `CarouselSection`으로 변경했다. 홈·장바구니 추천·상품 상세·러닝 세션은 같은 제목/오른쪽 컨트롤/레일 구현을 사용한다. `/publishing-guide?tab=carousel`에서 MainContentCard·ProductCard 각 12개 예시 카드, 데스크탑 48px 컨트롤과 모바일 터치 레일, 코드 복사를 제공한다. 기존 화면별 카드 크기와 필터 슬롯은 유지한다.

- 캐러셀 `tabs` 슬롯이 있으면 제목 아래 탭 행 오른쪽에 컨트롤을 배치하며, 없으면 제목 오른쪽을 유지한다. 홈 베스트셀러를 이 옵션으로 연결하고 가이드에 기본/탭 포함 예시를 함께 추가했다. 모바일 컨트롤 숨김과 탭 선택 상태는 유지한다.

- 카트 추천 영역은 CartContent에서 가이드와 같은 CarouselSection + ProductCard를 직접 조합한다. 카트 전용 OrderRecommendations portrait 분기를 제거했으며, 다른 화면의 compact/checkout과 OrderRecommendationItem은 유지한다. 카트는 공통 products를 직접 사용하며 데스크탑 4열/모바일 150px 카드와 10px 간격은 유지한다.

- NumberStepper 감소 아이콘을 hoka-action-minus-regular로 교체했다. 기존 24px 크기와 수량 조작은 유지하고 아이콘 가이드 사용처를 갱신했다.

- plus-regular/minus-solid/minus-regular를 디자인팀 hoka-action-plus-regular/hoka-action-minus-regular로 통일했다. NumberStepper·InquiryOrderLookup의 기존 교체를 유지하고 ProductListingPage를 변경했다. 사용처가 없어진 SVG 3개·등록·가이드 항목·README 링크를 제거했으며 기존 아이콘 크기는 유지한다.

- Figma 296:19866의 18px 기본 xmark Regular 원본을 xmark-regular.svg로 등록했다. hoka-action-xmark-regular-20 SVG/등록을 제거하고 카트 삭제·ModalDialog 닫기를 xmark-regular size={20}으로 교체했다. 가이드에 폰트어썸 기본형 18px 카테고리와 18/20/14px 개별 복사 예시를 추가했다. 기존 24px 디자인팀 액션 아이콘은 별도로 유지한다.

- 사용자 후속 지시에 따라 Figma 296:16546/296:24896의 18px 원본 plus-regular/minus-regular를 다시 등록했다. 기본형 가이드에 각각 18px·16px 미리보기와 개별 복사 코드를 추가했으며 화면 사용처는 변경하지 않았다.

- CatalogFilterTrigger에 plus-regular/minus-regular size={16}을 실제 적용했다. 가이드 적용 예정 표시를 제거하고 디자인팀 액션 아이콘 사용처에서 ProductListingPage를 제외했다. 기존 필터 접기/펼치기 동작은 유지한다.

## 마이페이지 상단 로그아웃과 빈 주문 헤더 보완 (2026-11-05)

Figma [마이페이지 메인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1413-131325)의 PC 기본 1533:43644·주문 없음 1480:36896과 모바일 기본 1413:131326을 기준으로 이름 오른쪽에 로그아웃을 추가했다. PC는 기존 Button secondary/short의 높이 40px, 모바일은 link/md의 밑줄·14px·400 굵기를 사용하며 모바일 하단 48px 버튼은 유지한다. 기존 ContentSection.headerProps.action과 RouteContent의 logoutOpen을 재사용해 페이지·공용 컴포넌트·상태 owner를 추가하지 않았다.

/mypage/preview-no-orders는 PC에서 기존 상품정보·수량·가격·주문상태 헤더를 유지하고 모바일은 기존 빈 상태만 표시한다. 확인 문구의 중복 물음표를 제거해 '로그아웃 하시겠습니까?'로 표시한다. /mypage·/mypage/preview-no-orders·/mypage/preview-logout의 URL과 IA 연결, 상품·관심상품 등 예시 데이터, 기존 빈 상태 Typography는 보존한다. 로그아웃은 확인창 열기/닫기만 수행하며 실제 인증 요청·저장·완료 이동은 미연동이다. 연결 책임은 owner의 [ 개발팀 바인딩 ] 주석에 기록했다.

검증: Codex가 PC 1920px의 상단 버튼 높이 40px, PC 빈 화면의 네 열 헤더와 모바일 375px의 헤더 생략·상단/하단 로그아웃 표시를 DOM과 계산 스타일로 확인했다. 모바일 상단 밑줄·14px·400, PC Escape 닫기와 모바일 닫기·확인 후 포커스 복귀 및 URL 유지, 기본 예시 5개·New·관심상품 6건 유지를 확인했다. 타입·Panda·대상 ESLint/Prettier 및 Next 빌드는 통과했다. 전체 lint는 비대상 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef 8건으로 실패했다. 브라우저 스크린샷은 캡처 시간 초과로 이미지 비교를 완료하지 못했으며, 명시적 플랫폼·전체 경계 폭 검사는 실행하지 않았다. 출처: src/app/mypage/_components/MyPageContent.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-05T02:07:59.450Z.

## 문의 제목과 마이페이지 빈 화면 시안 보완 (2026-11-05)

Figma 파일 qyXJp4bnoeYSQxQULV8Wql의 [상품리뷰 1487:38311](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1487-38311), [배송지 1978:60309](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1978-60309), [관심상품 1978:74225](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1978-74225), [최근 본 상품 2025:149807](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2025-149807), [재입고 2025:152235](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2025-152235), 문의 등록 [모바일 1241:92705](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1241-92705)·[PC 1241:92753](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1241-92753)을 기준으로 보완했다.

InquiryFormLayout은 모든 선택 상태에서 페이지 제목 '1:1 문의'와 Home > 고객센터 > 1:1 문의 경로를 표시한다. 선택 여부로 제목을 나누던 orderSelected prop과 호출부만 제거했으며 문의 입력란의 제목, 안내 팝업 제목과 선택 fixture는 보존했다. 제목은 기존 PC 36px·모바일 22px·900을 유지한다.

상품리뷰·배송지·관심상품·최근 본 상품·재입고의 빈 상태는 기존 EmptyState.page를 재사용한다. 제목은 headingKr7/headingKr5로 PC 28px·모바일 22px·900·검정, 설명은 body3/body4로 16px/14px이며 제목과 설명 사이 16px을 둔다. PC 본문 상단 패딩은 160px이며 리뷰는 탭을 제외한 최소 755px, 나머지는 795px 영역이다. 모바일 리뷰·배송지·최근·재입고는 실제 셸 높이를 뺀 영역에서 중앙 정렬하고 관심상품은 시안의 200px 상단 여백을 유지한다. 중첩 layoutProps는 css.raw로 추출해 모바일 최소 높이가 실제 생성되게 한다. 자동 셸의 홍보 배너 50px과 breadcrumb 여백은 디자인의 상태바와 구분해 계산했다.

배송지 빈 안내를 제목과 설명으로 분리하고 기존 onAdd 버튼을 빈 상태 action으로 이동했다. 버튼은 PC 180px·모바일 322px 기준과 가용 폭 제한을 사용하며 정상 목록의 하단 추가 버튼과 배송지명 스타일은 그대로다. 상품 빈 상태의 별도 하단 disclaimer를 본문 설명에 통합하고, 재입고 정상 PC 목록의 잘못된 최근 본 상품 안내를 재입고 알림 안내로 수정했다. 공통 EmptyState·MyPageFrame·플랫폼·폰트 정의와 상품/리뷰/주소 fixture·콜백·최소 로컬 UI 조작은 유지한다. 실제 API·인증·저장·삭제 연동을 추가하지 않았다.

검증: PC 1920px·모바일 375px에서 여섯 대상 기본 화면과 다섯 빈 URL의 DOM·계산 스타일을 확인했다. 제목 28/22px·900, 설명 16/14px·간격 16px, PC 상단 패딩 160px과 최소 높이, 모바일 중앙/상단 배치 및 가로 넘침 없음을 확인했다. 배송지 추가 버튼으로 기존 편집 폼이 열리고 기본 상품·리뷰·주소가 유지되며 재입고 정상 PC에서 최근 상품 안내가 사라짐을 확인했다. 빈 재입고 화면을 1024/1025·1199/1200px로 전환해 모바일/PC 분기와 1200px 미만 PC 캔버스 및 1200px 이상 가로 넘침 없음을 확인했다. CDP 실제 글리프 폰트는 Pretendard Black 웹폰트였다. 대상 ESLint/Prettier·타입·Panda·Next 빌드 검사를 수행했다. 전체 lint는 비대상 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef 8건으로 실패했다. 스크린샷은 캡처 시간 초과로 이미지 비교를 완료하지 못했으며 명시적 preview 플랫폼과 열린 overlay resize는 미실행이다. 브라우저 확인은 DOM/계산 스타일과 조작 범위이며 픽셀 일치를 주장하지 않는다.

출처: 위 6개 작업 트리 파일. 기록: codex/gpt-6, 2026-11-05T03:41:02.449Z. 기존 신뢰 메타데이터와 source_revision은 보존한다.

## 재입고 빈 화면 설명 가운데 정렬 (2026-11-05)

Figma [2063:70557](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2063-70557)의 설명 2498:93424는 현재 CENTER다. MyPageProductHistory의 재입고 전용 PC 왼쪽 정렬 override를 제거해 기존 EmptyState.page의 가운데 정렬을 상속한다. 제목·설명 너비와 글자 크기·문구·예시 데이터·상태 owner는 유지한다. 이 기록이 앞선 재입고 설명 정렬 관측보다 우선한다.

검증: Codex가 /mypage/restock-alerts/preview-empty를 1116px·1920px·375px에서 열어 제목과 설명의 계산 text-align=center를 확인했다. PC 설명은 520px·16px, 모바일은 319px·14px이며 제목은 기존 28/22px이다. hoka-markup-handoff의 기존 EmptyState·Panda·표시 전용 경계를 점검했고 새 래퍼·서비스 연결은 없다. 출처: src/app/mypage/_components/MyPageProductHistory.tsx 작업 트리, codex/gpt-6, 2026-11-05.

## EmptyState 모바일 내부 여백 통일 (2026-11-05)

Figma [전체 빈 화면 2734:86819](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2734-86819)과 [콘텐츠 내부 빈 상태 2736:86820](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2736-86820)의 좌우 내부 12px을 공통 EmptyState 모바일 기본값으로 통일했다. page/content뿐 아니라 standard/minimal/plain도 같은 내부 여백을 사용한다. 바깥 레이아웃이 --layout-mobile-inline-gutter(현재 16px)를 소유하고 EmptyState가 내부 12px을 소유해 각 변 28px을 확보한다. page/content 텍스트 그룹의 320/520px 최대 너비는 PC에서 유지하고 모바일에서는 해제해 가용 폭을 채운다. 콘텐츠형의 기존 모바일 최소 높이 154px과 각 화면의 명시적 세로 여백·정렬·문구·액션은 유지한다.

관심상품·최근 본 상품은 목록용 -16px 여백을 빈 상태에도 적용해 바깥 gutter를 상쇄하던 원인을 수정했다. 음수 여백과 제목의 보상 패딩은 상품이 있는 목록에서만 유지한다. 마이페이지 요약의 주문 없음은 px=0 override를 제거한다. 화면 전체 폭을 쓰는 상품 목록 무결과·검색 무결과·러닝세션 빈 상태는 해당 소유자에서 calc(var(--layout-mobile-inline-gutter) + 12px)를 적용해 바깥 gutter도 확보한다. 공통 컴포넌트에서 바깥 gutter를 이중 부여하지 않으며 PC 스타일과 데이터/콜백·서비스 경계는 변경하지 않는다.

EmptyState 직접 JSX 사용 16곳을 소스로 조사했다. 미사용 AccountDataList와 직접 empty URL이 없는 InquiryListPreview의 빈 분기는 소스만 점검했고, 실제 확인은 다음 17개 상태 URL에서 수행했다: 관심상품·최근 본 상품·재입고·배송지·리뷰 작성 가능/작성 완료·마이페이지 주문 요약·러닝세션 신청 내역·주문·쿠폰·러닝세션·공지·FAQ·1:1문의·상품 목록 무결과·상품 상세 문의 없음·검색 무결과. 문의 목록은 기본 /support/inquiries가 빈 상태이며 존재하지 않는 /support/inquiries/preview-empty를 검증 URL로 기록하지 않는다.

검증: Codex가 17개 URL을 375/540px에서 직접 열어 EmptyState 또는 해당 full-width 소유자의 계산 패딩 12/28px과 가로 넘침 없음을 확인했다. 관심상품·최근·마이페이지 주문 요약은 마지막 최대 너비 보완 후 375/540/1024px에서 각 변 28px·내용 너비 319/484/968px, PC 1920px에서 기존 520/320px 최대 너비 유지를 재확인했다. 정상 관심상품·최근·상품 목록·러닝세션의 예시 이미지와 목록 표시 및 가로 넘침 없음을 확인했다. 대상 ESLint/Prettier·Panda·타입 검사와 Next 빌드를 수행했다. 기존 전체 lint 오류는 이번 범위에서 수정하거나 재검사하지 않았으며 새 스크린샷·명시적 preview 플랫폼·열린 overlay resize 검증은 수행하지 않았다. hoka-markup-handoff 기준으로 기존 소유자·공통 옵션·Panda·반응형·미연동 서비스 경계를 점검했다.

출처: 위 5개 작업 트리 파일. 기록: codex/gpt-6, 2026-11-05T04:19:28.294Z. 앞선 재입고 설명 가운데 정렬 보정은 그대로 유지한다.

## 주문 목록 제목 하단 간격 보정 (2026-11-05)

Figma [2121:9345](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2121-9345)의 Section Header 2121:9346 하단 패딩은 40px이다. OrdersContent의 기존 ContentSection에서 view=list·returns=false인 주문 목록만 PC gap 16px을 40px로 변경한다. 모바일 목록은 16px, 취소/반품은 PC 40px·모바일 24px, 주문 상세는 기존 gap 16px을 보존한다. 제목과 본문 사이 여백을 기존 부모에서 소유하며 추가 래퍼·자식 margin을 만들지 않는다. 라우트·fixture·콜백·서비스 경계는 변경하지 않는다.

검증: Codex가 1440/375px에서 /mypage/orders와 /mypage/orders/preview-empty의 실제 제목 영역 아래 간격을 40/16px로 확인했다. /mypage/returns는 40/24px, /mypage/orders/preview-detail은 기존 section gap 16px과 본문 자체 여백을 포함한 실제 간격 40/24px를 확인했다. Panda 생성·대상 ESLint/Prettier를 수행했고, 한정된 간격 수정으로 전체 타입/빌드는 재실행하지 않았다. hoka-markup-handoff의 ContentSection·부모 간격·반응형·표시 전용 경계를 점검했다. 출처: src/app/mypage/orders/_components/OrdersContent.tsx 작업 트리, codex/gpt-6, 2026-11-05T04:29:53.252Z.

## 마이페이지·고객센터 사이드 메뉴 시안 반영 (2026-11-05)

마이페이지와 고객센터의 바깥 프레임은 같은 --layout-web-content-inline-space(110px)와 최대 1532px을 사용한다. 이전 마이페이지의 64px 차감 때문에 1385px에서 브레드크럼이 32px과 55px로 달랐고, 1031px의 1200px PC 캔버스에서는 사이드바와 본문도 각각 23px 차이가 났다. MyPageFrame을 고객센터와 같은 계산식으로 맞췄다. PC 안쪽 최대 1200px·34px 안쪽 여백·190px/98px 열 배치, 모바일 16px과 메뉴 숨김은 유지한다.

SideNavigation 기존 그룹형은 Figma [마이페이지 2121:9344](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=2121-9344)의 제목 28px/900, 그룹명 20px/400·행간 26px, 항목 16px/400·행간 20.8px을 적용한다. 제목과 메뉴 사이 48px, 그룹 간 24px, 그룹명 행 상하 8px과 하위 그룹까지 10px, 항목 상하 4px과 사이 8px은 부모 Stack 및 행에서 관리한다. 현재 링크 aria-current와 검정 밑줄은 유지한다. 고객센터는 [1973:15195](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design?node-id=1973-15195)의 SUPPORT 28px/900, 메뉴 20px/400·행간 26px·상하 8px·사이 24px을 적용한다. 제목 높이 28px 뒤 46px을 두어 메뉴를 사이드바 시작 기준 74px에 배치한다. 영문은 기존 HOKA·한글은 Pretendard를 재사용한다. 탐색 URL, 현재/비활성 상태 계약, 데이터 및 주문 목록 간격 수정은 별개로 유지한다.

검증: Codex가 주문/배송조회와 온라인 회원등급 안내를 1031/1385/1920/375px에서 열어 두 사이드바·브레드크럼 시작점 일치, 글자 크기·굵기·행간·행 패딩·메뉴 시작점, aria-current, 모바일 숨김을 확인했다. 프레임 수정 단계에서 1024/1025·1199/1200px도 확인해 PC 1200px 캔버스와 1200px 이상 가로 넘침 없음을 검증했다. CDP에서 한글 Pretendard Black/Regular와 영문 커스텀 HOKA 글리프를 확인했다. 영문 face의 내부 family/postScript 이름은 '.'으로 표시되어 기존 hoka CSS 연결과 구분했다. 대상 ESLint/Prettier·Panda·타입·Next 빌드를 통과했다. 새 스크린샷·명시적 플랫폼·열린 overlay resize는 미실행이다. hoka-markup-handoff의 기존 탐색 owner·부모 간격·반응형·Next Link 경계를 점검했다. 출처: 위 두 작업 트리 파일, codex/gpt-6, 2026-11-05T04:45:21.116Z.

## 버튼이 있는 빈 화면의 공통 간격 (2026-11-05)

EmptyState의 page 변형은 제목과 설명 사이 16px, 버튼이 전달되면 설명 그룹과 버튼 사이 32px을 적용한다. 배송지 빈 화면과 상품 목록 무결과 화면이 이 기본값을 공유한다. 화면 소유자는 바깥 여백과 버튼 스타일을 관리한다.

검증: 1543px·375px에서 두 화면의 실제 간격이 16px·32px임을 확인했다. 출처: EmptyState.tsx, ProductListingPage.tsx, AddressManagement.tsx 작업 트리. 기록: Codex, 2026-11-05.

## 검색 결과 없음의 제목과 설명 (2026-11-05)

검색 결과 없음은 EmptyState의 page 변형을 사용한다. 제목은 PC 28px과 모바일 22px의 900 굵기, 설명은 PC 16px과 모바일 14px이며 두 문구 사이에는 공통 16px 간격을 적용한다. PC 최소 높이 470px과 모바일 상하 96px을 검색 화면이 지정한다.

1543px과 375px의 /search/preview-no-results에서 계산 스타일과 16px 간격을 확인했다. 두 폭에서 문서 가로 넘침이 없었다. 대상 ESLint·Prettier와 Panda 생성이 통과했다. 출처는 ProductListingPage.tsx 작업 트리와 사용자 브라우저 주석이다. Codex, 2026-11-05.

## PC 검색 결과 정렬 (2026-11-10)

PC 검색 결과 제목 오른쪽에 상품 목록과 같은 정렬 드롭다운을 배치한다. 정렬을 선택하면 검색어와 필터를 유지하고 URL의 sort를 갱신하면서 page를 지운다. 준비된 상품은 기존 정렬 함수로 재배치하며, 실제 조회는 통합 소유자가 URL 조건에 맞춰 최신 상품 목록과 조회 상태를 전달하는 경계로 남아 있다. 모바일 정렬은 필터 시트에서 제공하며, 검색 결과 없음 미리보기에는 정렬을 표시하지 않는다.

Codex가 PC 브라우저에서 네 옵션, 낮은가격순 선택 시 Clifton 결과의 144,000원·240,000원 순서, 검색어 보존·page 제거와 뒤로 가기를 확인했다. 390px에서 필터 시트의 정렬을 확인했고, 빈 결과는 HTTP 응답의 안내 문구와 정렬 미노출을 확인했다. 대상 ESLint·Prettier, 타입 검사와 Panda 생성이 통과했다. 출처는 `src/components/catalog/ProductListingPage.tsx` 작업 트리다.

## 모바일 상품 목록과 검색 결과의 색상 선택 (2026-11-10)

공통 `ProductCard`의 모바일 목록에서 `colorThumbnails`가 제공되면 썸네일을 버튼으로 표시한다. 선택한 옵션 ID로 현재 이미지 데이터를 찾아 카드 대표 이미지에 반영한다. 색상 이름만 제공되는 상품은 기존 읽기 전용 썸네일을 유지한다. 선택은 카드 안의 미리보기 상태이며 현재 페이지 URL은 그대로 유지된다. 상품 상세 링크 동작은 [색상별 상품 상세 이동](#목록-카드의-색상별-상품-상세-이동-2026-11-26)을 따른다.

Codex가 473px 모바일 목록과 검색 결과에서 Summit Pace 4의 색상 버튼을 연속 선택해 대표 이미지와 `aria-pressed`가 바뀌고 URL이 유지됨을 확인했다. 1440px 목록에서 PC 호버 미리보기의 색상 선택도 확인했다. 대상 ESLint와 타입 검사를 통과했다. 출처는 사용자 브라우저 주석과 `src/components/common/molecules/ProductCard/ProductCard.tsx` 작업 트리다.

## 목록 카드의 색상별 상품 상세 이동 (2026-11-26)

검색·상품 목록에서 색상 칩은 현재 옵션 ID만 선택한다. 사진과 상품명 링크는 모바일 및 PC 미리보기에서 표시 중인 색상의 `href`를 함께 사용한다. 선택된 옵션이 없거나 색상별 주소가 비어 있으면 카드 `href`, 그 값도 생략하면 대표 상품 ID의 상세 경로로 연결한다. PC 미리보기를 닫으면 두 링크도 기존 카드 주소로 돌아간다. 목록 소유자가 색상별 상세 주소를 준비해 `product.colorThumbnails`에 전달한다.

의류 PDP의 함께 본 상품처럼 연결할 상세 페이지가 없는 표시 예시는 `ProductCard`에 `href={null}`을 전달한다. 이미지와 상품명은 일반 콘텐츠로 렌더링된다. `href` 생략과 `undefined`는 기본 상품 링크를 사용한다. Codex가 375px 의류 PDP에서 여섯 카드의 이미지 로드와 링크 미생성을 확인했다.

검증은 타입 검사, 변경 소스 ESLint, PC·모바일 렌더링 12개 사례를 통과했다. 임의의 옵션 ID, 상세 주소 미제공, 현재 옵션 교체·제거, PC 미리보기 닫힘, 추천 카드 링크를 확인했다. 로컬 브라우저에서 검증 페이지의 초기 HTML은 렌더됐으나 클라이언트 초기화가 완료되지 않아 실제 클릭 이동은 확인하지 못했다.

출처는 사용자 요청과 `src/components/common/molecules/ProductCard/ProductCard.tsx`, `src/components/common/molecules/ProductOptionList.tsx`, `src/mocks/products.ts` 작업 트리다. 기록은 Codex, 2026-11-26이다.

## 배송지 변경 모달 footer (2026-11-05)

배송지 변경은 PC 중앙 모달과 모바일 전체 화면 모달에서 공통 `ModalDialog`의 단일 저장 버튼을 사용한다. 저장 연동 전에는 버튼을 비활성으로 표시한다. 출처는 `src/app/checkout/_components/CheckoutShipping.tsx` 작업 트리다.

## 모바일 전체 화면 모달의 본문 버튼 (2026-11-05)

`ModalDialog`의 모바일 전체 화면 기본값은 본문 안에서 버튼을 함께 스크롤하는 배치다. `mobileFixedFooter`를 지정하면 화면 하단에 버튼을 고정한다. 배송지 변경의 저장은 본문 아래에 배치하고 장바구니 옵션 변경과 회원가입 약관 상세는 기존 고정 배치를 명시한다. 출처는 `src/components/common/layouts/ModalDialog.tsx`, `CartDialogs.tsx`, `SignupTermsContent.tsx` 및 `ModalGuide.tsx` 작업 트리다.

## 바인딩 주석의 제거된 Context 이름 정리 (2026-11-05)

`src/components/phone-verification/phone-verification.types.ts`의 `[ 개발팀 바인딩 ]` 주석에서 제거된 `usePhoneVerification`·`PhoneVerificationContext`를 지우고 통합 소유자가 발송/검증을 연결한다고 고쳤다. 주석만 바꿨으며 UI·타입·스타일 영향은 없다. 범위와 현재 기준은 [데이터 바인딩 현재 연결 경계](data-binding.md#현재-연결-경계-2026-11-05)를 따른다.

- 하트 Regular/Solid를 Figma 296:25330의 18px 원본으로 교체했다. Wishlist 기본 모바일 22px/데스크탑 24px, ProductCard history 14px, listing 모바일 22px로 사용하며 기존 텍스트형 관심상품 14px를 유지한다. 가이드 기존 20px 하트를 제거하고 기본형 카테고리에 18px 원본 두 상태만 표시한다.

- 사용자 시안 확인에 따라 ProductCard listing 하트는 데스크탑 24px/모바일 18px로 명시했다. 기본형 하트 가이드의 모바일 22px 공통 기준을 제거하고 상품 목록 화면 기준만 기록한다. 다른 화면 크기는 이번 교정에서 변경하지 않았다.

- 확정된 하트 크기: 상품 상세 데스크탑 22px/모바일 20px를 Wishlist 호출에 명시하고, 관심상품·최근 본 상품의 history 카드는 양쪽 18px로 수정했다. 장바구니 양쪽 14px와 상품 목록 데스크탑 24px/모바일 18px는 유지하며 가이드에 화면별 값을 기재했다.

- 공유 아이콘 arrow-up-from-bracket-regular를 Figma 296:20401의 18px 원본으로 교체하고 기본형 가이드로 이동했다. 상품 상세 ShareButton 아이콘은 모바일 20px/데스크탑 22px로 적용한다.

- check-solid는 기존 18×18 SVG 원본을 유지하고 StepIndicator 완료 단계 크기를 12px에서 14px로 수정했다. 가이드의 기존 faCheck 항목을 기본형 18px 카테고리로 이동하고 실제 14px 사용처를 명시했다.

- 모바일 배송조회 OrderTrackingDialog의 직접 Drawer·헤더·푸터·배경 스타일을 제거하고 공통 BottomSheet 기본형을 사용한다. 배송 본문과 onClose, 하단 닫기 버튼을 전달하며 데스크탑 ModalDialog 분기는 그대로 유지한다.

- 주문 취소·반품 신청 OrderClaimRequest는 모바일에서 공통 BottomSheet 기본형, 데스크탑에서 기존 ModalDialog를 사용한다. 폼 JSX와 입력 상태는 같은 컴포넌트에서 공유하고 신청 버튼은 목업으로 유지한다. 모바일 전용 ModalDialog 스타일을 제거하고 모달 가이드의 사용처 설명을 갱신했다.

- 최종 방향: 배송조회·주문 취소·반품 신청은 플랫폼별 BottomSheet 분기 없이 ModalDialog mobilePresentation="bottomSheet"로 통일한다. 공통 모바일 옵션은 전체 너비/상단 20px 라운드/최대 높이 화면-44px/헤더 56px/body3 타이틀/xmark-regular 24px를 제공한다. 데스크탑 모달 규격은 보존하고 가이드 예시의 별도 모바일 스타일을 제거했다.

- 바텀시트 디자인 시스템 1306:8008 / 1313:8442 / 1313:8517 / 1313:8543 기준으로 기존 selection을 default로 통합했다. appearance는 default/catalog만 제공하고 Dropdown·PreviousTermsPicker는 기본값을 사용한다. 기본형 헤더 56px(상단20/좌우24), body3, 닫기20px, 상단 라운드20px. scrollable은 화면-44px 확장 및 본문 스크롤/상단 구분선, footer는 선택 슬롯으로 48px 버튼·상단/좌우16·하단32px(+safe-area)를 제공한다. 본문 하단은 비스크롤형에 푸터가 있으면24px, 그 외에는32px이다. 가이드에 기본/스크롤 × 푸터 유무 네 사례와 catalog 예시, 각각의 복사 코드를 제공한다. ModalDialog의 bottomSheet 옵션은 이번 변경 대상이 아니다.

- 사용자 최종 지시에 따라 별도 BottomSheet 구현과 catalog 옵션을 삭제했다. 모든 호출(상품 필터·Dropdown·PreviousTermsPicker)을 ModalDialog mobilePresentation="bottomSheet"로 통합했다. 모바일 표시 방식은 popup/fullscreen/bottomSheet이며 scrollable과 footer 유무를 독립적으로 조합한다. 가이드 네 조합도 데스크탑 중앙 팝업/모바일 하단 표시를 공유하고 FormGuide 설명을 갱신했다. 앞선 BottomSheet 독립 구성 기록은 이 결정으로 대체된다.

## PDP 개정 시안 적용 (2026-11-05)

PC 1920px 기준 1016px 미디어와 484px 구매 패널 사이 32px를 유지한다. 모바일 상세에는 상품 정보·리뷰·상품문의 앵커와 고정 구매 CTA를 표시한다. 의류는 EveryRun 사진·스와치와 XS–XXL, 사이즈 앵커, 의류 특징을 별도 준비 데이터로 사용한다. 사이즈 상세와 리뷰는 시안의 크리마 표시 영역이며 서비스는 연결되지 않았다.

상세 가격은 기존 ProductPrice의 detail 모드로 PC 18px·MO 16px, 할인 가격 줄 간격 14px를 표시한다. Sale 시안의 290,000원·20%·240,000원은 준비된 표시값이다. 품절은 옵션에 따른 회색 CTA와 입고 알림 CTA를 표시하며 사이즈 미선택 오류는 PC/MO 모두 선택 영역에 직접 표시한다.

선택 옵션은 PC 구매 패널과 모바일 하단 시트가 기존 목록 표현을 공유한다. 완료는 공통 모달에서 PC 너비 640px·모서리 10px, 모바일 상단 모서리 24px를 사용한다. 시트 손잡이는 36×4px 장식이다. 최대 높이 시트는 상단 여유 92px를 두고 내부 스크롤과 하단 CTA를 분리한다. 수량 조작은 로컬 표시만 바꾼다. [디자인 출처와 상태별 URL](routing.md#pdp-개정-시안과-ia-상태-2026-11-05).

브라우저에서 PC 가격 18px와 할인 줄 간격 14px, PC 모달 640px, 모바일 시트 375px·모서리 24px와 최대 높이에서의 내부 스크롤을 확인했다. Escape로 닫으면 PDP 패널의 버튼에 포커스가 돌아온다. 변경 파일 ESLint·Prettier, 상품상세와 IA 관련 테스트 17개, Panda 생성과 Next 프로덕션 빌드를 통과했다.

- 2026-11-06: 아이콘 레지스트리·SVG 목록에서 서비스 사용처가 없는 바구니 아이콘을 제거했다.

- 2026-11-06: TextInput의 비밀번호 보기·숨기기 아이콘은 18px이며 black.60 색상 토큰을 사용한다. 기본 숨김 상태는 사선 눈, 표시 상태는 일반 눈이다. 버튼의 접근성 이름은 다음 동작을 안내한다.

- 2026-11-06: 상품 목록 카테고리 제목은 공통 Typography의 데스크탑 heading7(28px)·모바일 heading5(22px)를 사용한다. Figma 1227:53005, 1559:21298.

- 2026-11-06: SearchHeader의 닫기 아이콘은 xmark-regular 20px로 표시한다.

## PDP 기준 공통 모달 스타일 (2026-11-06)

일반 ModalDialog는 PC 기본 최대 너비 568px, 모서리 10px, body3 제목을 사용한다. PC 헤더·푸터 좌우 여백은 16px이고 본문은 24px다. 일반 모바일 팝업·전체화면은 모서리 0px를 사용한다. 실제 모바일 바텀시트의 기본 제목은 headingKr9다. 모바일 바텀시트는 상단 모서리 24px, 36×4px 장식 손잡이, 좌우 16px, 푸터 하단 32px를 사용한다. 스크롤형은 기존 높이 제한과 본문 스크롤·헤더 구분선을 적용한다. 출처는 사용자 첨부 장바구니 완료 팝업과 `ModalDialog.tsx` 작업 트리다.

브라우저에서 1571px PC와 375px 모바일의 크기·모서리·여백을 확인했다. 완료·옵션 최대 높이 상태의 본문 스크롤과 Escape 닫기·포커스 복귀를 확인했다. 완료 팝업을 연 상태에서 1024/1025px, 1199/1200px 경계를 오가며 PC와 모바일 표시 전환을 검증했다.

일반 스타일 복원 후 PC 1440px와 모바일 375px에서 가이드의 기본 팝업·전체화면·스크롤 바텀시트를 확인했다. 가이드 예시의 Escape 닫기와 포커스 복귀, 배송조회·주문 취소·반품 및 PDP 완료의 모달 크기·여백과 본문 가로 넘침을 점검했다. 주문 취소·반품의 화면 전용 모바일 본문 좌우 여백은 24px다.

- 2026-11-06: 최근 검색어 훅은 패널 열림 시 전달된 예시 배열로 로컬 목록을 초기화한다.

- 2026-11-06: 검색 결과 없음 화면(피그마 773:42273, 906:2560)은 검색어와 건수를 데스크탑 28px Black, 모바일 16px Medium과 영문 서체 숫자로 표시한다. 두 줄 안내는 데스크탑 16px·모바일 14px regular, black.60이다. 고정 미리보기 /search/preview-no-results는 검색어 G45678을 사용한다. 출처: src/components/catalog/ProductListingPage.tsx, src/components/catalog/ProductListingStatePreview.tsx.

- 2026-11-06: 모바일 검색 결과 입력칸은 결과 건수와 필터 상태에 관계없이 magnifying-glass-regular 16px를 사용한다.

- 2026-11-06: FAQ·모바일 상품 검색 결과·헤더 검색 패널의 SearchField는 기본 Regular 돋보기 16px를 공유한다.

- 2026-11-06: 상품 상세 A/S 처리 절차는 단계 번호·제목·설명으로 구성한다. 이 절차 전용 더미 아이콘 5종은 등록 및 파일에서 제거했다.

- 2026-11-06: FormField의 boxed 라벨은 info 아이콘을 직접 렌더링하지 않는다.

- 2026-11-06: 비밀번호 상태 아이콘은 hoka-eye-slash-regular(숨김)와 hoka-eye-regular(보임) 이름으로 등록한다.

- 2026-11-06: magnifying-glass-regular.svg는 디자인 시스템 296:22996의 18px Regular 원본이며 SearchField는 size=16으로 표시한다.

- 2026-11-06: sliders-regular.svg는 디자인 시스템 296:11385의 18px Regular 원본이다.

- 2026-11-06: 임직원 쿠폰 디자인에 쓰이는 circle-check-solid 18px를 등록했다. 쿠폰 화면은 첫 항목 Solid, 둘째 항목 Regular를 각각 18px로 표시한다.

## 마이페이지 고객지원 메뉴 진입 (2026-11-09)

마이페이지 사이드 메뉴의 FAQs·1:1문의와 대시보드의 같은 바로가기는 고객센터 URL에 `from=mypage`를 붙인다. 공유 브레드크럼에는 기존과 같이 라벨과 링크를 넘기며, 진입별 상위 항목은 [고객지원 라우트](routing.md#마이페이지고객센터-브레드크럼과-화면-제목-2026-11-09)에서 선택한다. 작업 트리 출처는 `src/app/mypage/mypage.data.ts`와 `src/app/mypage/mypage-home-data.ts`다.

## 고객사 타이포그래피 정의 2026-11-10

`src/components/common/atoms/Typography.eland.ts`는 고객사 전용 타이포그래피 45개를 정의한다. `Typography.tsx`는 이를 Panda recipe와 `TypographyVariant`에 포함한다. 호출부는 `variant`, `web`, `mo`로 전용 스타일을 선택할 수 있다. 이 기록의 범위는 공용 정의와 타입이다.

## 고객사 화면 타이포그래피 적용 2026-11-10

상품 목록은 제목과 결과 건수에 표준 variant를 재사용하고 필터 선택지·선택 태그·적용 버튼에 고객사 스타일을 적용한다. 상품 상세는 상품 정보 본문과 선택 옵션·합계·구매 버튼·장바구니 완료 문구를 화면에서 구성한다. 옵션 합계는 준비된 표시 금액을 사용한다.

러닝클럽은 목록과 상세의 제목·세션 정보·신청 버튼에 고객사 스타일을 적용한다. 공용 Badge의 `textProps.variant`로 런클럽 분류와 프로모션의 라벨 스타일을 선택할 수 있다. 런치 캘린더는 목록·상세에 고객사 스타일을 적용하며, 상세의 가격은 `product.priceLabel`을 ContentHeader에 전달한다.

## 상품 상세 사이즈 오류 타이포그래피 2026-11-10

공용 `ProductSizeSelector`는 선택적 `errorVariant`로 오류 문구의 타이포그래피를 지정한다. 오류 메시지는 기존 `FormField`의 alert와 설명 연결을 사용한다. 상품 상세는 `eland-product-option-error`를 전달해 사이즈 미선택 문구를 PC 14px, 모바일 13px의 Pretendard 500으로 표시한다.

## 브레드크럼 링크 글자 정렬 (2026-11-10)

Breadcrumb 내부 링크를 flex 가운데 정렬해 링크에 감싸인 글자와 현재 페이지 Typography의 줄 상자 높이를 맞춘다. 기존 글자 규격과 사용자 조정 간격은 유지한다. 출처: `src/components/common/molecules/Breadcrumb.tsx` 작업 트리.

브레드크럼 클래스는 모듈의 `style` 객체에 묶어 `style.link`와 `style.label`로 참조한다. 두 항목 모두 flex 가운데 정렬을 사용한다.

주문 내역의 장바구니 담기는 Typography web body4·mo body5 medium으로 표시하고 기존 아이콘 크기는 유지한다. 출처: `src/components/orders/OrderHistoryProduct.tsx`.

## 도움말 아이콘 색상 옵션 (2026-11-10)

HelpTooltip·HelpToggletip의 `iconColor`는 Icon의 color 타입을 재사용하며 안내/질문 아이콘에만 전달한다. 생략 시 기존 Icon 기본 색상을 유지한다. 예: `iconColor="black.60"`. 출처: `src/components/common/molecules/HelpTips.tsx` 작업 트리.

도움말 퍼블 가이드에 iconColor 색상 예시(Tooltip black.60, Toggletip blue.100)와 개별 복사 코드, 타임라인 항목을 추가했다. 출처: `src/app/publishing-guide/_components/HelpTipsGuide.tsx` 작업 트리(2026-11-10).

## DescriptionList 퍼블 가이드 (2026-11-10)

퍼블 가이드의 항목과 값 탭은 실제 화면의 표시 데이터와 DescriptionList 호출부 스타일을 기준으로 17개 예시를 제공한다. 상품·런칭·러닝·주문 데이터는 화면의 기존 데이터 모듈을 참조하고, 문의 고객 정보와 회원정보는 화면의 기본 표시 값을 그대로 사용한다. 임의 상품 무게·회원정보·주문 예시는 제거했다. 실제 호출이 없는 OrderInformationSection은 화면 예시에서 제외했다.

문의등록, 상품 상세 스펙 2종·고시·상품 정보, 런칭 상세 2종, 러닝 세션 2종, 주문 수령인·취소·반품·회수·사유, 회원정보 3종을 포함한다. usePlatform으로 주문·클레임 표시와 상품 정보 항목명을 실제 화면처럼 구분하며 반품 사유 DescriptionList는 데스크탑에서만 표시한다. 글꼴·색상·간격·열 너비·구분선과 복사 코드를 실제 호출부에 맞췄다. 출처: DescriptionListGuide.tsx, descriptionListExamples.tsx와 각 예시 source에 기록한 화면 파일. 서비스 연동은 추가하지 않았다.

2026-11-10: HelpTooltip·HelpToggletip의 선택적 `className`은 안내 아이콘의 트리거 Button에 전달된다. 팝업 본문 스타일과는 별개이며 생략하면 기존 스타일을 유지한다. 출처: `src/components/common/molecules/HelpTips.tsx` 작업 트리.

DescriptionList 가이드의 복사 액션은 코드 영역 오른쪽 위에 기존 가이드와 같은 copy-regular 18px·32px 아이콘 버튼으로 표시한다(2026-11-10). 출처: `DescriptionListGuide.tsx` 작업 트리.

2026-11-10: 항목과 값·캐러셀 가이드도 GuideCopyToast를 사용한다. 모든 복사 제공 가이드의 성공/실패 알림을 같은 상단 토스트로 표시하며 매 복사마다 새 id를 부여해 연속 복사 시 표시 시간을 갱신한다. 출처: `DescriptionListGuide.tsx`, `CarouselGuide.tsx` 작업 트리.

## 복사 토스트 디자인과 모션 (2026-11-10)

GuideCopyToast는 화면 하단 40px 중앙에 검정 238×40px(긴 문구는 높이 확장)·모서리 52px·흰색 body4 medium으로 표시한다. 3초 후 퇴장하며 진입은 12px 아래에서 위로+페이드 인, 퇴장은 아래로+페이드 아웃을 각각 200ms 적용한다. 모션 감소 설정에서는 전환 시간을 0으로 한다. 연속 복사는 기존 타이머와 애니메이션을 정리하고 다시 시작한다. 출처: `GuideCopyToast.tsx` 작업 트리, Figma Main / PLP / PDP의 PC PDP 공유하기 및 사용자 제공 모션 명세. 이전 상단·2초 안내를 대체한다.

## 공통 Toast atom (2026-11-10)

가이드 전용 GuideCopyToast를 `src/components/common/atoms/Toast.tsx`로 옮기고 `Toast`·`ToastNotice`로 변경했다. `notice: { id, text } | null`과 `onDismiss(id)`로 임의의 안내 메시지를 받으며 복사 여부와 메시지는 호출자가 결정한다. 하단 40px·3초 노출·슬라이드/페이드·모션 감소 및 연속 표시 정리 동작은 유지한다. 모든 가이드 import와 의존 그래프를 새 경로로 갱신했다. 출처: Toast.tsx와 퍼블 가이드 작업 트리.

2026-11-10 검증: 변경 가이드 파일 ESLint와 OKF 검사 통과. Ego에서 데스크탑 목록 17개, 모바일 표시 목록 16개(반품 사유는 데스크탑 전용)와 상품 스펙·수령인 표시를 확인했다. TypeScript 검사에는 변경 소스 오류가 없었으나 삭제된 라우트를 가리키는 기존 .next/types 오류가 남아 전체 통과는 아니다.

## 장바구니·주문/결제·주문/배송조회 시안 갱신 (2026-11-16)

장바구니 본문은 PC에서 720px 목록·360px 요약 패널을 위한 1136px 내부 폭과 72px 상단 여백을 사용한다. 빈 장바구니는 “장바구니가 비어 있습니다.” 문구, PC 가로 180px 버튼 두 개와 모바일 전체 폭 세로 버튼으로 관심상품·베스트 상품 탐색을 제공하며, 동일 preview에서 추천 상품 캐러셀을 표시한다. 실제 장바구니 조회·삭제·주문 요청은 연결하지 않았다.

주문/결제는 PC 720px 본문·56px 열 간격·360px 요약 패널을 사용하고, 요약 패널은 24px 패딩·28px 간격의 연한 배경으로 표시한다. 완료 안내는 PC 상단 160px, 모바일 64px에서 시작하며 제목·설명·180px 확인 버튼을 기존 탐색 링크로 유지한다. 배송지·쿠폰·결제 수단·동의는 기존 고정 표시 데이터 및 로컬 UI 상태를 그대로 사용한다.

주문/배송조회 빈 목록은 상태 현황과 기간 필터를 유지하고, PC 빈 표 영역의 최소 높이는 267px, 모바일은 192px이다. 상태 수량은 preview fixture이며 서버 조회 결과가 아니다. 배송 조회 모달의 기존 PC·모바일 공통 `ModalDialog`/바텀시트 소유권은 변경하지 않았다.

PC 기본 폭 및 모바일 375px에서 `/cart/preview-empty`, `/checkout`, `/mypage/orders/preview-empty`를 직접 열어 문구·버튼·추천 상품·열 배치·빈 목록을 확인했다. 대상 ESLint, Panda 생성, 의존 그래프 생성을 통과했다. 전체 TypeScript 검사는 이번 변경과 무관한 삭제된 `collection` 라우트와 기존 Button/ModalDialog 타입 오류로 실패했다. 디자인 출처는 [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)와 작업 트리의 `CartEmptyContent.tsx`, `CheckoutForm.tsx`, `OrdersList.tsx`다.

## 상품 목록 필터 순서와 명칭 (2026-11-16)

`ProductListingFilterPanel`은 정렬, 성별, 카테고리, 사이즈, 발볼, 색상, 컬렉션, 신발유형, 가격 순서로 필터를 표시한다. 기존 `액티비티` 필터는 같은 `activity` 값·URL 처리·선택 상태를 유지한 채 `카테고리`로 이름만 바꿨다. 기존 `러닝 타입`·`주행감`·`안정성` 섹션은 삭제하고, 시안 확인용 `쿠셔닝화`·`안정화`·`스피드화` 고정 선택지를 신발유형에 표시한다. 이 선택지는 아직 결과 조회나 URL과 연결하지 않는다.

브라우저에서 `/products?gender=men&sort=popular`의 PC 필터 순서와 변경된 두 명칭을 확인했다. 변경 파일 ESLint·Prettier를 통과했다. 출처: 사용자 지정 순서와 `src/components/catalog/ProductListingPage.tsx` 작업 트리.

## 인증 색상 의미 토큰 보정 (2026-11-16)

로그인 오류의 테두리와 문구는 컬러 스케일 `red.100`이 아니라 의미 토큰 `error`를 사용한다. `error`는 최종 화면 기준 #CC0000이며, 기존 `red.100`과 퍼블리싱 컬러 가이드 값은 변경하지 않았다. FormField의 invalid 테두리와 Typography의 error tone만 의미 토큰을 참조한다.

인증번호 남은 시간은 검증 오류가 아니므로 `error` 대신 의미 토큰 `accent`를 사용한다. `accent`는 red.80(#E10F00)을 참조하며 로그인 계정 찾기·휴대폰 인증·회원정보 인증의 공통 VerificationCountdown에 적용된다. 실제 오류의 `error`(#CC0000)와 red.100 컬러 스케일은 변경하지 않는다.

## ModalDialog 9개 유형과 슬롯 recipe (2026-11-16)

`ModalDialog`의 필수 `variant`는 alert·confirm·terms·form·selection·tracking·detail·image·sizeGuide다. 안내·선택 확인·약관·입력·목록 선택·배송조회·상세 정보·이미지·사이즈 가이드를 구분하며 content 및 address variant는 사용하지 않는다. 기존 모바일 popup/fullscreen/bottomSheet는 유형과 별개다. 31개 파일의 42개 JSX 사용처를 전환했으며 가이드의 동적 예시는 준비된 variant 값을 전달한다.

이번 사용자의 명시적 스타일 분리 요청을 해당 TSX 내부 스타일 원칙의 예외로 적용해 `ModalDialog.recipe.tsx`에 Panda sva와 슬롯별 클래스 생성을 둔다. viewport·backdrop·popup·header·title·content·message·description·footer·actions를 관리하고, alert/confirm 및 문서형의 공통 정의를 공유한다. header/footer의 기존 css 예외는 recipe의 raw 스타일과 병합한 뒤 클래스를 생성한다. 도메인 폼·상품·약관 본문의 고유 스타일과 상태는 기존 소유자에 남긴다. 숫자로 전달하는 푸터 열 offset은 기존 CSS 변수 계약을 유지한다.

alert/confirm의 `message`·선택적 `description`과 자유 본문 `children`은 상호 배타적이다. 기본 actions와 custom footer도 배타적이며 기존 폼의 type/form/disabled와 콜백을 유지한다. 공통 모달은 요청·완료 판정·자동 성공 닫기를 추가하지 않는다. 기존 주소 모달은 form의 `formLayout="divided"`로 구분선·입력 높이·푸터 배치를 보존한다. 기본 폭은 640px, lg는 800px이고 sizeGuide는 크기 옵션이 없을 때 768px이다. 과거 존재하지 않던 md 사용은 기본 폭으로 전환했다.

[HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 모달 모음에서 구조화된 레이아웃·타이포·버튼 정보를 읽었다. 일반 PC 헤더 상단40/좌우32px·제목24px Regular·행간1.5, 정형 본문 제목28px Black·행간1.2, 설명16px·행간1.5, 기본 확인 버튼180×48px을 recipe로 표현한다. 모바일 제목20px, 정형 본문 제목20px, 기본 CTA44px과 표시 방식별 viewport 제한을 적용한다. 화면별 기존 예외는 전부 같은 디자인이라고 단정하지 않는다.

브라우저에서 9개 가이드 유형의 PC1440/MO375 열기·닫기, 긴 약관 스크롤, Escape 포커스 복귀와 disabled 액션을 확인했다. 실제 화면 10개를 각 폭에서 확인해 본문 가로 넘침이 없었으며 주소 편집 값은 resize 후 유지됐다. 실제 의류 사이즈 가이드는 모바일 표343px·PC 팝업768px, inch 전환과 포커스 복귀를 확인했다. 열린 모달에서 1024/1025·1199/1200 전환과 PC1200px 캔버스 규칙도 확인했다. 데스크톱 엔진의 scrollbar-gutter 예약 여부에 따라 MO375의 가용 폭은 360px 또는375px이며, 팝업은 가용 폭에서32px를 뺀다. 새 고정 플랫폼 브라우저 시나리오는 추가하지 않았고 기존 명시적 플랫폼 SSR 검사는 통과했다. [검증 한계](../development/verification.md#modaldialog-유형-계약과-검증-2026-11-16).

출처는 위 디자인과 해당 작업 트리이며, 검증 주체는 Codex다. 이전 모달 치수·유형 기록보다 이 절과 현재 소스를 우선한다.

## Alert·Confirm 상세 스타일 보정 (2026-11-16)

사용자 브라우저 주석의 상세 수치를 현재 우선 기준으로 적용했다. `ModalDialog.recipe.tsx`의 공유 notice 정의에서 alert와 confirm의 헤더를 PC24px/MO20px·700·행간1.5·자간-0.02em·검정으로 지정한다. 정형 본문 제목은 PC28px/MO20px·900·행간1.2, 설명은16px·400·행간1.5다. PC10px/MO24px 팝업 반경과 본문 아래/버튼 아래 PC40px·MO24px 간격은 유지한다.

notice 푸터의 버튼은 PC180×48px·최대180px, MO는 가용 너비·높이/최소높이44px·반경52px·패딩12px 24px을 사용한다. 두 버튼은 모바일에서 기존 수평/수직 액션 배치를 따른다. 라벨은 PC16px/MO15px·700·행간1.3·자간-0.02em이며 Primary의 흰색과 Secondary의 기존 검정색을 유지한다. 공통 Button 및 다른 variant의 recipe는 변경하지 않았다.

PC1408/MO517에서 두 유형의 계산 스타일·버튼 크기·간격·반경과 가로 넘침 없음을 확인했다. 본문/버튼 앞뒤 간격은 정확히40px/24px이고, detail 제목은400을 유지했다. 실제 글리프는 헤더·버튼에서 Pretendard-Bold, 본문 제목에서 Pretendard-Black을 사용한다. 변경 recipe의 ESLint·Prettier, Panda 생성과 모달 타입 계약 검사1개가 통과했다. 구조·요청·콜백·폼·서비스 연결 계약을 변경하지 않아 전체 빌드는 다시 실행하지 않았다. 출처: 사용자 제공 상세 주석, 현재 recipe 작업 트리, Codex의 브라우저 확인.

## IA 유형 칸의 모달 variant 표시 (2026-11-16)

계정 잠금 안내 모달의 기본 STATE 행에서 상태 아래에 `variant="alert"`를 표시한다. 부모 popup 행에는 표시하지 않는다. 연결 메타데이터의 선택적 modalVariant를 읽고, 대괄호는 표시하지 않는다. 기존 행·STATE·접기·링크는 유지한다. 출처: screenConnections.ts·IaStructurePage.tsx 작업 트리와 사용자 주석.

## Alert·Confirm 정형 본문 누락 보정과 STATE 표시 (2026-11-16)

계정 잠금 인증 만료·마케팅 수신내역·비밀번호 변경 확인/완료·배송지 삭제 확인은 variant만 지정하고 개별 Stack/ContentHeader/Typography 본문을 남겨 공통 message 스타일을 우회하고 있었다. 이 본문을 message/description으로 전환했다. 수신내역3줄의 줄바꿈과 입력 화면의 form id·submit 버튼 연결, 닫기·확인 콜백은 유지한다. 정형 모달의 선택적 feedback 슬롯은 기존 pending/error 표시를 전달하며 children 계약과 배타적이다. 수신내역 pending은 기존 확인 버튼 disabled를 유지하고, 공통 모달은 요청·성공 판정·자동 닫기를 추가하지 않는다.

인증 만료와 수신내역은 PC1440/MO375에서 제목28px/20px·900·왼쪽 정렬, 설명16px, 버튼48px/44px, 본문→버튼 및 하단40px/24px과 가로 넘침 없음을 확인했다. 비밀번호 확인·완료와 주소 삭제도 같은 제목 치수·굵기로 확인했다. 실제 비밀번호 입력의 form="profile-password-form"·type="submit"은 보존됐다. 서비스 실패/재시도 요청은 새로 실행하지 않았고 feedback 연결은 기존 표시 계약이다.

IA는 [STATE별 실제 모달 유형과 검색](routing.md#state-모달-유형-전수-표시와-검색-2026-11-16)을 사용한다. 사용자 제공 예시 이미지·브라우저 주석과 관련 작업 트리가 출처이며 Codex가 위 범위를 확인했다.

## 임직원 쿠폰 등록 안내 팝업 (2026-11-16)

[HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 제공된 모바일 프레임에서 쿠폰등록 헤더, 쿠폰이 등록되었습니다. 본문, 확인 버튼을 읽었다. 본문20px·900·행간1.2, 본문/버튼 간격24px·좌우16px, Medium CTA와18px 닫기 아이콘을 기존 ModalDialog alert로 표현한다. 시안의8px 반경·일부 Regular 라벨은 앞서 사용자가 확정한 공통 alert의 MO24px 반경·헤더/CTA700 규칙을 우선한다. PC는 별도 시안을 추정하지 않고 공통640px·180×48px CTA를 사용한다.

CouponManager가 임직원 전용 등록 안내의 open과 열기 버튼 ref를 소유한다. 두 발급 버튼은 준비된 팝업을 열람하고 확인·닫기·Escape는 닫기만 수행한다. 실제 발급·등록 요청·쿠폰 개수/목록 갱신·인증·저장은 구현하지 않는다. 일반 일련번호 등록 UI와 오류 상태의 기존 개발 제외는 유지한다. 실제 발급 성공 뒤 이 표시를 열고 실패·pending·재시도와 목록 갱신을 연결하는 책임은 기존 마이페이지 통합 소유자에게 있다.

PC1440/MO375에서 두 버튼의 열기·닫기, 각각으로 포커스 복귀와 직접 preview의 첫 버튼 복귀를 확인했다. PC640px·본문28px·버튼180×48px, MO 가용 폭375px일 때 팝업343px·본문20px·버튼311×44px을 확인했다. Windows classic scrollbar 예약15px이 생기는 캡처에서는 가용 폭과 팝업/CTA가15px 좁아질 수 있다. 일반 쿠폰 화면은 임직원 영역과 팝업을 표시하지 않는 것도 확인했다. 쿠폰 등록 서비스를 구현한 검증은 아니다. 출처: 위 디자인, 사용자 요청, 현재 CouponManagement 작업 트리와 Codex 확인.

## alert·confirm 전체 사용처 점검 (2026-11-16)

정적·조건부·props spread를 포함한 production 사용처20곳과 가이드1곳을 추적했다. 계정 잠금 안내 설명의 중첩 Typography를 일반 span으로 바꿔 공통16px 스타일 상속을 보장했다. alert/confirm은 message 정형 본문만 허용하고 당시 custom children은 나머지7개 variant만 허용했다. 이후 productOption 추가로 현재는8개다. 타입 회귀 검사로 개별 본문 재도입을 막는다. feedback·폼 제출 및 액션 계약은 보존한다. 이후 추가한 런칭 안내까지 production21곳에서 개별 본문/헤더/푸터 override와 중첩 Typography 누락이 없음을 재확인했다.

PC1440/MO375의 고정 STATE25개씩에서 제목·설명·버튼·여백의 계산 스타일과 넘침을 확인했다. 소셜 가입 안내2개, 재입고 취소, 가이드 alert/confirm도 각 플랫폼에서 열기·Escape를 확인했다. 출처는 사용자 요청과 관련 작업 트리이며 Codex가 실제 확인했다.

## 아이디 확인 confirm 결과형 (2026-11-16)

사용자 PC/MO 주석을 기준으로 아이디 조회 결과를 confirm의 noticeLayout="result"로 표현한다. 필수 intro, 강조 message, 선택 description을 공통 슬롯에 두고 독립 IdConfirmationMessage의 Typography/여백 구현을 제거했다. 단일 사용처를 기존 라우트에 합쳤으며 별도 wrapper나 새 variant는 추가하지 않는다. 결과형은 confirm에만 허용하고 일반 안내 및 다른 variant의 intro 전달은 타입으로 막는다.

제목은 양쪽 모두 아이디 / 비밀번호 찾기이며 PC24px/MO20px·700·행간1.5다. intro는16px·400·행간1.5·검정, intro와 아이디 간24px, 아이디는 HOKA28px/22px·700·행간1, 설명은14px·400·행간1.5·#777777이다. 아이디와 설명 간격은 기존 PC32px, 사용자 지정 MO52px이며 버튼 간격8px과 PC 수평/MO 수직 배치·fullscreen을 유지한다. 일반 alert/confirm 본문28px/20px·900 규칙은 그대로다. 출처: 사용자 첨부 주석·현재 작업 트리·Codex 실행 확인.

후속 사용자 주석으로 intro 앞에 이름 span과 님을 추가했다. 현재 OOO는 표시 fixture이며 이름 span만 PC/MO16px·500·행간1.5를 적용하고 나머지 문구는400을 유지한다.

PC 설명→버튼은 후속 사용자 주석에 따라40px로 정정했다. result 설명의 PC 아래24px 여백을 제거해 공통 content의 아래40px만 사용한다. MO는 후속 지정32px에 맞춰 설명 아래16px·인라인 푸터 위16px을 사용한다.

## Terms 모달 상세 규격 (2026-11-16)

사용자 지정 [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC/MO 알뜰폰 사업자 팝업을 사용자의 명시적 확인에 따라 terms 공통 외형 기준으로 적용했다. 추가 선택 약관 PC/MO 시안에서 실제 문서 구성을 읽어 보완했다. 제목은 Pretendard24px/20px·400·행간1.5, PC640px·반경10px, 헤더40px 32px 0/MO24px 16px 0, 본문24px 32px 40px/MO24px 16px을 사용한다. 본문→확인 PC40px/MO32px, 버튼 아래40px/24px이다.

확인 버튼은 PC180×48px, 모바일 가용 폭·42px이다. 모바일 시안의 고정 내부18px와 상하12px padding을 읽은 관측값이며 alert/confirm의44px 버튼을 변경하지 않는다. 버튼 label은16px/15px·400·행간1.3·자간-0.02em, 반경52px이다. terms에만 적용하고 다른 variant나 공통 Button 기본값은 유지한다.

modalTermsContentRecipe에 약관명16px·400, 문서 테두리#E9EAEB·내부24px 16px·문단 간20px, 문단 제목→본문12px, 문서→공고일8px과 공고일14px/13px·#777777을 모았다. 본인확인 필수·선택/이전 약관과 가입 약관이 이 className을 사용한다. 실제 약관 원문·표·링크·본문 fixture는 각 소유자가 유지한다. 도메인 글자나 알뜰폰 업체 목록을 공통 컴포넌트에 넣지 않았다.

가입 약관과 가이드의 개별 확인 버튼을 공통 actions로 옮겨 규격이 우회되지 않게 했다. 가입 약관의 기존 확인은 본문에 직접 있었으므로 모바일에서 계속 본문 마지막에 스크롤된다. 기존 footer가 없어 동작하지 않던 mobileFixedFooter 지정은 제거했다. 명시적인 고정 footer 옵션 자체는 가이드에서 계속 제공한다. 사용자 주석·위 디자인·관련 작업 트리가 출처이며 Codex가 확인했다.

사용자 후속 주석이 위 최초 시안값보다 우선한다. terms 제목은 PC24px/MO20px 모두700, 본문 항목/문단 그룹 간격은PC/MO24px이다. 세로 구획 간격은 content padding이 아니라 header의 margin-bottom24px과 footer의 margin-top40px/MO32px로 소유한다. footer가 있는 외부 배치에서 content 세로 padding은0이고 좌우32px/MO16px만 유지한다. 모바일 본문 내 footer는 마지막 하단24px을 기존 content가 소유한다. 긴 스크롤과 고정 footer에서도 구획 사이 margin이 남는다.

사용자 요청으로 알뜰폰 사업자 팝업도 detail에서 terms로 전환했다. 업체 표시 데이터·본문·모바일 fullscreen·확인/닫기 콜백은 유지하고 공통 terms 헤더/여백/버튼 규격을 적용한다.

## 문서형 모달 공통 외형 확장 (2026-11-16)

사용자 요청으로 selection/form/tracking/detail의 기본 shell을 terms와 동일한 contentModal 정의로 공유한다. header 아래 margin24px, 제목 PC24px/MO20px·700, content 좌우32px/16px·기본 세로padding0, footer 위 margin40px/32px과 아래40px/24px을 사용한다. 기본 확인은 PC180×48px·MO가용폭×42px이다. 바텀시트의 기존 상단padding이 새 margin과 중복되지 않게 compound 스타일을 정리했다. 약관 문서 테두리·공고일 슬롯을 다른 도메인에 강제로 넣지 않는다.

공통 외형 확장 당시 tracking의804px PC 높이를 유지했으나, 후속 배송조회 보정에서 콘텐츠 기반 자연 높이로 변경했다. 모바일 표시 방식, size 옵션·본문 스크롤·액션 콜백은 유지한다. 주소 formLayout=divided의 구분선/입력 및 footer 예외(모바일44px·700)는 유지한다. 당시 보존한 장바구니 상품열 정렬 offset은 후속 productOption 전환에서 제거했다. 주문 신청·런칭 알림·쿠폰 상세·이전 약관 선택의 개별 padding/헤더/푸터 치수는 공통 margin과 중복되지 않게 정리했다.

쿠폰 상세의 본문 line-height6px 강제를 제거하고 portal 내부에서만 body 행간1.5를 적용해 문장 겹침과 압축된 높이를 수정했다. 본문14px·21px, 공고13px·19.5px·#777777, 행 간24px·상세조건 간16px을 사용하며 고정 높이는 추가하지 않는다. 사용자 추가 주석에 따라 PC/MO 수량·혜택 금액·사용기간 숫자는 HOKA14px·700·21px, 사용기간#040404·우측 정렬로 표현한다. [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 쿠폰 상세 PC/MO와 사용자 첨부 이미지·주석이 출처다. 헤더·footer 공통 규격은 앞선 사용자 확정값이 개별 디자인의 Regular/버튼 높이 관측보다 우선한다.

## 이미지 모달 시안 적용 (2026-11-16)

`ModalDialog.recipe.tsx`의 image 슬롯과 `modalImageContentRecipe`를 문의 첨부파일 및 모달 가이드에서 공유한다. PC는 폭 640px·반경 10px, 모바일은 반경 20px의 손잡이 없는 하단 시트다. 헤더 아래 margin 24px, 미리보기 240×240px, 이미지와 페이지 표시 간격 PC 40px/MO 24px, 하단 여백 PC 24px/MO 32px을 적용한다. 페이지 표시는 5px 점·활성 너비 21px·간격 5px이다. 이미지 원본은 contain으로 비율을 보존하며 업로드 미리보기의 unoptimized 예외를 유지한다.

제목은 구조화된 시안의 400과 달리 사용자 확정 공통 기준·첨부 화면의 700을 유지하며 PC 24px/MO 20px·행간 150%다. [화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)을 기준으로 한다.

검증: 문의 첨부파일에서 PC 640×409px, MO 375×379px, 프레임 240×240px과 간격 40px/24px을 계산 스타일로 확인했다. 실제 글리프는 Pretendard-Bold다. 페이지 표시 전환, 열린 상태 1024/1025·1199/1200px resize의 선택 유지·팝업 내부 가로 넘침 없음, Escape·다시 열기·트리거 포커스 복귀를 확인했다. 타입 검사·대상 ESLint/Prettier·Panda·기존 모달 타입 계약 검사가 통과했다. 브라우저 스크린샷은 PC/MO 각 한 차례 재시도 후에도 캡처 시간 초과로 비교하지 못했다. 실제 첨부 이미지의 가로/세로 비율 및 명시적 preview 플랫폼·프로덕션 빌드는 이번에 별도로 실행하지 않았다.

## 상품 옵션 전용 모달 (2026-11-16)

ModalDialog의 열 번째 유형 productOption은 PC 640px 한 열·모바일 손잡이 있는 하단 시트다. shell과 본문은 ModalDialog.recipe.tsx의 productOption 및 modalProductOptionRecipe 슬롯 className으로 관리한다. CartDialogs의 optionType은 shoes/apparel이며 이름이나 사이즈로 상품 종류를 추정하지 않는다. 신발만 발볼을 표시하고 공통 컬러·사이즈 라디오는 기존 Radio를 직접 사용한다. 큰 상품 이미지와 수량 입력은 제공된 팝업 시안에 따라 제거했다.

PC 컬러 7열·74px, 사이즈 7열·36px, 모바일 5열·정사각 썸네일·38px 사이즈를 적용했다. 발볼은 PC48px/MO44px, 액션은 PC238×48px 두 개·MO 전체 폭44px 변경 버튼 하나다. 변경 전·품절 선택은 비활성이고 저장 요청은 미연결이다. 첨부 썸네일의 intrinsic height가 모바일에서 늘어나지 않게 height:auto를 적용했다. [디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 실제 PC/MO 캡처로 열 수·비율·품절·선택을 비교했다. 명시적 고정 플랫폼은 별도 실행하지 않았다.

## 배송조회 상세 시안과 자연 높이 (2026-11-16)

tracking은 PC640px·콘텐츠 자연 높이, MO 반경20px·손잡이 있는 하단 시트이며 최대 높이만 viewport-44px로 제한한다. 모바일에 고정 높이를 강제하지 않아 내용이 짧은 큰 화면에서 빈 공간이 생기지 않는다. 본문 flex:0 1 auto로 필요한 경우에만 내부 스크롤하고 닫기 푸터를 유지한다. PC 헤더 아래24px·본문 그룹24px·본문과 푸터40px, MO 헤더 아래32px·본문 그룹24px·footer 위 경계선과16px 여백·하단32px을 적용한다. MO 버튼44px·PC180×48px이며 헤더700을 유지한다.

OrderTrackingDialog의 도착일·기본정보·이력은 ModalDialog.recipe.tsx의 modalTrackingContentRecipe className으로 구성하고 기존 StepIndicator connected를 재사용한다. 도착일 PC28px/900·MO22px/900, 정보행12px 상하 여백·96px 라벨 열과8px 간격, 추적 표 PC14px/MO12px과 숫자 HOKA700을 적용한다. 처리일자는 강제 br 없이 점 구분 날짜와 시간을 표시한다. 내용 스크롤은 유지하며 시안처럼 스크롤바를 숨겨 작은 화면의 표 공간을 확보한다.

[디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design) 및 실제 PC/MO 캡처를 비교했다. PC 폭640px, MO375×812에서 시트 top44px·footer93px(top719px), 480×1251에서 콘텐츠602px·내부 root602.375px로 큰 잔여 공간이 없음을 확인했다. classic scrollbar 때문에375 viewport의 유효 client 폭은360px이다. 도착일·배송 단계·처리 날짜는 기존 주문 fixture 값이므로 시안의12월/두 단계와 다를 수 있다. 서비스 요청이나 새로운 배송 상태는 추가하지 않았다.

Dropdown 정렬 버튼은 데스크탑 글자 16px·화살표 18px, 모바일 글자·화살표 14px과 공통 줄높이 1.3을 사용한다.

## 회원등급 화면 표시 정리 (2026-11-16)

회원등급은 PC와 모바일 시안에 맞춰 등급별 구매 조건과 구매금액 산정 안내를 표시한다. 등급별 혜택의 이전 추가 설명을 제거하고 PC·모바일 안내 문구 및 간격을 조정했다. PC 공통 혜택은 두 행 각각에 하단 구분선을 표시하고 모바일은 구분선 없이 표시한다. 기존 회원 정보와 진행률 데이터 소유권은 유지한다. 출처: 회원등급 화면 및 표시 데이터, 2026-11-16.

마이페이지 주문 요약은 상품 정보와 배송 상태 배지를 두 열로 배치하고 16px 간격을 둔다. 배지는 일반 배치 흐름을 사용해 상품 내용과 겹치지 않는다. 출처: `src/app/mypage/_components/MyPageContent.tsx`, 2026-11-16.

마이페이지 주문 상품은 PC와 모바일에서 준비된 상품 배지·성별·상품명·용도를 표시한다. 모바일 요약은 상품 가격 대신 배송 상태를 표시하며, PC 주문 목록의 가격과 수량은 기존 별도 열에 유지한다. 출처: 마이페이지 화면 및 표시 데이터, 2026-11-16.

임직원 쿠폰 미리보기는 공통 secondary 버튼을 사용한다. 병합 시 사용자 확정 표현을 보존해 PC는 50% 두 항목·180×48px·간격16px, 모바일은50%·30%·가용 폭 분할·42px 높이·간격8px과700 라벨을 유지했다. 버튼은 공통 alert 등록 안내를 열며 닫은 뒤 해당 버튼으로 포커스를 복귀한다. 실제 발급 요청은 미연결이다. 출처: `src/app/mypage/coupons/_components/CouponManagement.tsx`, 2026-11-16.

쿠폰 상세는 공통 detail 모달의 기본 PC640px 및 모바일 전체 화면 표시를 사용한다. 병합 시 개별 제목·본문 padding·footer override를 재도입하지 않고 공통 배치와 숫자700·행간1.5를 보존했다. 출처: `src/app/mypage/coupons/_components/CouponManagement.tsx`, 2026-11-16.

쿠폰 화면의 제목, 임직원 쿠폰, 쿠폰 내역과 더보기 상태는 RouteContent에서 직접 구성한다. 쿠폰 카드와 상세 모달은 기존 역할을 유지한다. 출처: `src/app/mypage/coupons/_components/CouponManagement.tsx`, 2026-11-16.

상품리뷰 화면은 탭·정렬·건수·목록 구조를 MyPageReviewsContent에서 직접 구성하고, 반복되는 리뷰 항목과 리뷰 작성 모달은 유지한다. 출처: `src/app/mypage/reviews/_components/MyPageReviewsContent.tsx`, 2026-11-16.

## 장바구니·주문 영역 표시 규격 (2026-11-16)

- 장바구니 PC는 본문720px·요약360px·열 간격56px, 상품 이미지144px이다. 모바일은 이미지96px, 바깥 여백16px, 상품 옆 수량·가격과 하단 결제 바를 사용한다. 품절·기존 가격·관심상품·수량1의 휴지통 표현과 준비된 합계를 표시한다. NumberStepper의 선택적 `minimumControl`은 최솟값에서만 기본 감소 버튼을 교체하며 기존 소비자의 기본 동작은 유지한다.
- 추천 목록은 PC1776px 영역에 5개 카드와 다음 카드 일부를 표시한다. 모바일 추천 순서·성별 문구는 별도 준비된 표시 목록이다. 상품 탐색은 각 항목의 명시적 href를 사용한다.
- 주문서는 PC720/360px·56px 간격, 제목·섹션 간격48px, 수량 열158px을 따른다. 공통 OrderPageLayout에 `headerSpacing="relaxed"`만 추가해 기존 기본40px·none0px 소비자를 보존했다. 결제 수단6개는 PC한 줄·모바일3열2행이며 원본 브랜드 이미지를 사용한다.
- 보유 쿠폰은 PC640px·모바일 하단 시트다. 상품별 펼침·라디오 초안과 disabled 표시, 장바구니 쿠폰 요약을 구성한다. 적용 버튼은 요청하지 않는다. 취소·반품 신청은 PC640px, 이미지96px/모바일64px, 취소 수량·사유·상세 입력과 고정 환불액을 표시한다.
- 주문/배송 목록은 상태별 버튼과 주문 상품별 상태 그룹을 유지한다. 취소·반품 목록은 상품·주문일자·금액·처리상태4열이며 옵션·수량 열을 숨긴다. OrderHistoryProduct의 `showOptions` 기본값은 true로 기존 소비자를 유지한다.
- 각 route의 page-private UI, Panda TSX, semantic button/link와 기존 모달 focus/닫기 소유권을 유지했다. API·인증·가격/재고 계산을 추가하지 않았다. `[ 개발팀 바인딩 ]` 주석은 표시 모델·초안·식별자와 향후 연결 소유자를 구분한다.

러닝세션 신청내역과 쿠폰 페이지는 상단 제목 및 본문을 공통 ContentSection으로 구성한다. 기존 PC·모바일 간격과 탭 및 상세 상태 소유자는 유지한다. 출처: 마이페이지 화면 작업 트리, 2026-11-17.

상품리뷰의 표시와 미리보기 상태는 route-private `ReviewsContent.tsx`에서 관리한다. 기본 및 상태별 URL은 같은 화면을 상태별로 표시한다. 출처: 리뷰 화면 작업 트리, 2026-11-17.

상품리뷰의 제목·탭·목록은 `ReviewsContent`에서 직접 구성하며 상태와 편집 동작도 같은 화면에서 관리한다. 출처: 리뷰 화면 작업 트리, 2026-11-17.

러닝세션 신청내역은 제목에서 탭까지 PC 40px·모바일 32px, 탭에서 정렬 영역까지 PC 40px·모바일 32px을 각각 한 곳에서 지정한다. 리뷰와 러닝세션의 SegmentedControl 속성은 접근성 이름, 표시 방식, 값, 변경 핸들러, 옵션, 스타일 순으로 배치한다. 출처: 신청내역 화면과 HOKA 디자인, 2026-11-17.

공통 SegmentedControl의 underline 탭은 선택된 텍스트에 bold, 선택되지 않은 텍스트에 regular를 적용한다. 상품리뷰와 러닝세션 신청내역은 공통 상태 스타일을 사용한다. 출처: SegmentedControl.tsx 및 상품리뷰 화면, 2026-11-17.

밑줄형 SegmentedControl의 항목 최소 높이는 PC·모바일 44px이며, 공통 회색 하단선과 선택된 검정 하단선을 사용한다. 리뷰와 러닝세션 화면의 별도 높이·선 지정은 제거했다. 출처: SegmentedControl.tsx 및 마이페이지 화면, 2026-11-17.

상품리뷰와 러닝세션 신청내역의 선택 탭 상태는 tab/setTab으로 표현하고, 탭 옵션은 value·label 객체 배열을 직접 사용한다. 러닝세션의 상태 필터 값은 기존 표시 데이터와 동일하게 유지한다. 출처: 마이페이지 화면 작업 트리, 2026-11-17.

상품리뷰와 러닝세션 신청내역의 정렬 선택은 동일한 sort 상태와 변경 방식으로 관리한다. 리뷰 작성 오류는 직접 진입하는 고정 표시 상태이며 서비스 요청 상태와 입력값 기반 검증은 연결하지 않는다. 출처: 마이페이지 리뷰·신청내역 작업 트리, 2026-11-17.

상품리뷰와 러닝세션 신청내역은 표시할 항목 배열의 길이로 목록과 빈 상태를 분기한다. 러닝세션의 정렬·총 건수는 빈 상태에서도 표시하며, 총 건수와 미리보기 목록 길이는 별도 값으로 유지한다. 출처: 마이페이지 화면 작업 트리, 2026-11-17.

상품리뷰와 러닝세션 신청내역은 목록이 있는 분기에서 목록 다음에 공통 더보기 버튼을 배치하고 more가 있을 때 표시한다. 빈 상태에서는 표시하지 않는다. 출처: 마이페이지 화면 작업 트리, 2026-11-17.

상품리뷰 작성·수정 버튼은 선택 ID 조회 없이 탭에 준비된 고정 예시 팝업을 연다. 탭 선택과 입력은 로컬 상태로 유지하며 미리보기 주소별 목록·빈 상태·팝업 표시를 제공한다. 출처: 리뷰 화면 작업 트리, 2026-11-17.

상품리뷰 고정 상태는 목록과 빈 화면 여부를 직접 구분하고, 나머지는 팝업을 연 상태로 시작한다. 별도 미리보기 상태 설정 객체와 변경 가능한 목록 변수는 사용하지 않는다. 출처: `src/app/mypage/reviews/_components/ReviewsContent.tsx` 작업 트리, 2026-11-17.

작성한 리뷰의 고정 목록은 PC와 모바일 모두 동일한 2건과 총 2건을 표시하며 더보기를 표시하지 않는다. 이전 PC 1건·총 62건 예시와 모바일 전용 목록 분기는 이 변경으로 대체한다. 출처: `src/app/mypage/reviews/_components/ReviewsContent.tsx`, `src/app/mypage/reviews/reviewFixtures.ts` 작업 트리, 2026-11-17.

상품리뷰 탭별 목록·총 건수·더보기는 준비된 표시 데이터에서 읽고, 빈 화면과 열린 팝업도 고정 예시로 표시한다. 탭·정렬 선택과 팝업 입력은 로컬 상태로 유지하며 실제 조회·저장 동작은 연결하지 않는다. 출처: `src/app/mypage/reviews/_components/ReviewsContent.tsx`, `src/app/mypage/reviews/reviewFixtures.ts` 작업 트리, 2026-11-17.

러닝세션 신청내역의 탭별 목록·건수·더보기는 고정 표시 데이터로 준비한다. 취소 팝업은 선택 ID를 조회하지 않고 열림 상태만 관리한다. 탭과 정렬 선택, 팝업 열기·닫기는 유지하며 실제 조회와 취소 요청은 실행하지 않는다. 출처: `src/app/mypage/event-entries/_components/RunningSessionEntriesContent.tsx`, `src/app/mypage/event-entries/eventEntries.data.ts` 작업 트리, 2026-11-17.

상품리뷰의 목록 행은 Flex를 사용한다. 모바일에서 리뷰 작성과 수정하기 버튼은 상품 정보 오른쪽에서 상단을 맞춘다. 작성한 리뷰의 별점과 본문은 상품 정보 아래에서 상품명 시작선에 맞춘다. 출처: `src/app/mypage/reviews/_components/ReviewsContent.tsx` 작업 트리, 2026-11-17.

작성한 리뷰의 별점과 본문을 PC와 모바일에서 모두 `OrderProductSummary`에 전달한다. PC는 `reviewLayout="columns"`로 상품 정보·평점·본문을 열로 표시하고, 모바일은 기본 `stack`으로 상품 정보 아래에 표시한다. 두 표현은 `ProductReviewSummary`의 별점 표시를 공유한다. 출처: `src/components/common/molecules/OrderProductSummary.tsx`, `src/components/common/molecules/ProductCard/ProductReviewSummary.tsx`, `src/app/mypage/reviews/_components/ReviewsContent.tsx` 작업 트리, 2026-11-17.

`OrderProductSummary`의 `review` 유형은 구매일 `orderDate`와 `optionText`를 직접 받아 리뷰 화면의 상품 정보를 표시한다. `optionText`는 받은 그대로 표시하며 작성 리뷰의 PC 열·모바일 세로 배치는 플랫폼에 따라 적용한다. 출처: `src/components/common/molecules/OrderProductSummary.tsx`, 리뷰 화면과 상품 타일 가이드 작업 트리, 2026-11-17.

리뷰 유형의 상품명과 옵션도 주문 상품 요약의 공통 표시 구조에서 렌더링하며 구매일과 리뷰 유형의 타이포그래피만 해당 값으로 지정한다. 출처: `src/components/common/molecules/OrderProductSummary.tsx` 작업 트리, 2026-11-17.

## 주문 상품 요약 직접 사용 (2026-11-17)

주문 목록·상세·취소/반품 내역과 상품 타일 가이드는 `OrderHistoryProduct` 래퍼 없이 `OrderProductSummary variant="history"`를 직접 사용한다. 호출자는 `image`, `name`, 준비된 옵션 문구 `optionText`와 표시 `amount`를 전달한다. PC/MO 수량·금액 선택과 PC 표의 별도 수량·가격 열은 주문 화면에 남고 공통 컴포넌트는 `OrderLine`에 의존하지 않는다. 누락 금액은 표시하지 않으며 기존 모바일 표시값 우선순위를 보존한다.

공통 컴포넌트의 `statusText`는 상태 문구, `cartAction`은 기존 장바구니 버튼 표시를 맡는다. 장바구니 서비스는 미연결이다. `onClick`은 호출자 소유의 상세 열기이며 내부 버튼이나 커스텀 슬롯과 함께 전달할 수 없도록 타입으로 제한한다. 리뷰의 기본 64px 이미지·상단 정렬은 기존 review 유형에 맡기고 사용처와 복사 코드의 중복 props를 제거했다. `ProductIdentity`는 변경하지 않았다.

출처: `src/components/common/molecules/OrderProductSummary.tsx`, `src/app/mypage/orders/_components/OrdersProducts.tsx`, `OrdersList.tsx`, `OrderDetails.tsx`, 리뷰 화면, 상품 타일·아이콘 가이드 작업 트리. 기존 URL은 유지하고 의존 그래프를 정식 명령으로 재생성했다.

검증: 대상 ESLint·Prettier, Panda 생성, 의존 그래프 생성, diff 공백 검사와 OKF 검사(스테이징 없음 및 전체 작업 트리 누락 문서 없음)를 통과했다. 전체 타입 검사는 기존 `.next/types`의 삭제된 라우트 참조 오류로 실패했으며 `src/` 오류는 없었다. 브라우저에서 PC1440px 주문 목록·상세·취소/반품 목록, 모바일375px 동일 화면과 작성 리뷰·장바구니·주문하기의 가로 넘침/중첩 버튼 없음 및 주문 이미지 96px을 확인했다. 모바일 상품 버튼의 Enter 입력으로 취소 상세 진입과 상태 표시를 확인했다. 모든 디자인의 픽셀 일치나 실제 장바구니 요청을 검증한 것은 아니다.

## 별점·리뷰 조건부 표시 소유권 (2026-11-17)

`ProductReviewSummary` 분리 컴포넌트를 제거했다. `OrderProductSummary` 내부에서 rating이 undefined가 아닐 때 공통 RatingStars를, review 문구가 있을 때 Typography를 직접 표시한다. 0점은 유효한 별점으로 표시하며 둘 다 없으면 리뷰 영역을 생성하지 않는다. PC 열 배치와 모바일 상품명 시작선·8px 간격·별점 위 4px은 유지한다. 상품 타일 전체 정보 예시와 복사 코드도 직접 조건부 표시로 갱신했다. 마이페이지 호출부의 rating/review props와 ProductIdentity는 유지한다. 앞선 ProductReviewSummary 공유 기록은 이 변경 전의 이력이다. 출처: OrderProductSummary.tsx, ProductCardGuide.tsx 작업 트리.

검증: 대상 ESLint·Prettier, Panda·의존 그래프 생성과 diff 검사를 통과했다. 전체 타입 검사는 기존 `.next/types`의 삭제 라우트 참조 오류로 실패했으며 변경한 src 소스 오류는 없었다. 이번 통합 후 브라우저 시각 확인은 재실행하지 않았다.

## 리뷰 상품 타이포그래피 설정 (2026-11-17)

선택된 마이페이지 작성 리뷰 PC/MO 시안에 맞춰 OrderProductSummary의 reviewTypography에 구매일·상품명, 옵션, 리뷰 본문 설정을 모았다. 크기는 Typography web/mo로 지정하며 구매일·상품명은 PC16/MO13px, 옵션은 PC16/MO12px, 본문은 PC14/MO12px이다. 모두 regular, 줄높이 1.5이며 색상은 primary와 옵션 subtle(#4D4D4D) tone을 사용한다. reviewStyle은 줄높이와 PC 본문 말줄임/여백을 담당한다. 공용 Typography와 다른 상품 유형의 기본값은 변경하지 않았다. 출처: 사용자 선택 [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql), src/components/common/molecules/OrderProductSummary.tsx 작업 트리.

브라우저 PC1440/MO375에서 위 크기·줄높이·400 굵기·색상을 계산된 스타일로 확인했고 가로 넘침이 없었다. 대상 린트·포맷·Panda 생성 검사를 수행했다. 기존 fixture의 상품명·옵션·날짜·리뷰 문구 및 페이지 헤더/버튼 스타일은 이번 타이포그래피 변경 범위 밖이다.

## 별점·리뷰의 콘텐츠 소유권 정정 (2026-11-17)

사용자 요청에 따라 별점·리뷰와 PC 열/MO 세로 배치는 OrderProductSummaryContent 내부에서 처리한다. OrderProductSummary는 이미지와 콘텐츠를 한 번 렌더링하고 rating/review/reviewLayout을 콘텐츠로 전달한다. 바깥의 summary/result 조립, 리뷰 영역을 이미지 너비만큼 들여쓰던 calc, 중복 플랫폼별 리뷰 마크업은 제거했다. 모바일은 텍스트 콘텐츠 내부에 별점과 본문이 이어져 상품명 시작선에 자연스럽게 정렬된다. PC는 이미지 64px·간격 16px을 제외한 상품 텍스트 260:별점120:본문300의 flex 비율을 사용한다. 기존 Typography와 tone, 별점 0 표시 및 누락 리뷰 조건은 유지한다. custom content와 생성형 리뷰 props는 함께 전달하지 않는다. 출처: src/components/common/molecules/OrderProductSummary.tsx 작업 트리.

검증: 대상 ESLint·Prettier·Panda 생성·OKF·diff 검사를 통과했다. 전체 타입 검사는 기존 .next/types의 삭제 라우트 참조 오류로 실패했으며 src 오류는 없었다. 브라우저 PC1440/MO375에서 작성 리뷰의 텍스트와 64px 이미지 영역 및 가로 넘침 없음을 확인했고, 모바일 취소/반품 상품 클릭의 상세 진입과 중첩 버튼 없음을 확인했다.

2026-11-17 사용자 후속 요청으로 리뷰 전용 reviewTypography/reviewStyle과 Typography의 isReview spread 분기를 제거했다. 구매일·상품명·옵션은 기존 공통 타이포그래피, 리뷰 본문은 body5를 사용한다. PC 본문 말줄임/여백과 별점·리뷰 조건부 표시, PC/MO 배치는 유지한다. 앞선 시안 타이포그래피 설정 기록은 제거 전 이력이다. 출처: OrderProductSummary.tsx 작업 트리.

## 주문 상품 요약 조건 중복 정리 (2026-11-17)

사용처가 없는 reviewLayout 옵션을 제거했다. 별점/본문이 있는 review 유형의 PC는 열 배치, 그 외는 세로 배치를 콘텐츠 내부에서 직접 결정한다. 실제로 마이페이지 cart 유형에서 사용하는 alignStart는 유지한다. 이미지 기본 PC/MO 크기는 defaultImageSizes에 모으고 기존 명시적 imageSize override와 sizes 토큰 매핑을 보존한다. 공통 variant 타입과 history 판정을 공유하고 숫자 금액 포맷을 한 번만 계산한다. 클릭 루트의 padding은 클릭 스타일 한 곳에서 설정한다. review 전용 타이포그래피는 다시 추가하지 않았다. 출처: src/components/common/molecules/OrderProductSummary.tsx 작업 트리.

이미지 기본/명시 크기와 금액 undefined/0/숫자/문자열 23개 조합의 변경 전후 표시값이 같음을 확인했다.

검증: 대상 ESLint·Prettier·Panda·OKF·diff 검사를 통과했다. 전체 타입 검사는 기존 .next/types의 삭제 라우트 참조 오류로 실패했으며 src 오류는 없었다. 브라우저 PC1440/MO375에서 작성 리뷰·주문 목록·장바구니의 진입과 가로 넘침/중첩 버튼 없음을 확인했다.

2026-11-17 구매일과 구매 문구는 리뷰 조건 없이 Typography web="body3" mo="body4-2"를 직접 사용한다. PC16px/MO13px이며 날짜의 language="en"은 유지한다. 출처: OrderProductSummary.tsx 작업 트리.

2026-11-17 사용자 요청으로 상품명도 유형 조건 없이 Typography web="body3" mo="body4-2"를 직접 사용한다. 모든 OrderProductSummary 기본 상품명은 PC16px/MO13px이며 기존 medium 굵기와 cart의 두 줄 제한은 유지한다. 옵션 타이포그래피는 변경하지 않았다. 출처: OrderProductSummary.tsx 작업 트리.

- 배송지 관리 목록의 모바일 제목선·항목 간격·주소 색상·버튼 문구와 일반 배송지 배지를 시안에 맞췄다. 임베디드 주소 목록의 기존 표시를 유지한다.

- 배송지 목록이 비어 있어도 모바일에서 배송지 관리 제목과 빈 상태를 함께 표시한다.

- 배송지 빈 목록 모바일 제목 아래에도 구분선을 표시한다.

- 배송지 빈 화면의 추가 버튼은 PC 180px, 모바일 전체 너비로 표시한다.

- 배송지 빈 화면 모바일 액션의 좌우 12px 내부 여백을 제거해 버튼을 콘텐츠 폭에 맞춘다.

- EmptyState의 모바일 제목·설명에만 좌우 12px을 적용하고 액션은 전체 폭을 사용한다. 배송지 화면의 별도 패딩을 제거했다.

- 배송지 빈 목록은 공통 프레임의 남은 공간을 채워 가운데 정렬하며 상단 높이의 고정 계산을 사용하지 않는다.

- 배송지 빈 화면은 데스크탑에서 상단 160px 여백을 적용하고 모바일에서는 남은 영역 가운데에 배치한다.

- 페이지형 EmptyState는 PC 상단 160px, 모바일 남은 영역 가운데 정렬을 공통으로 사용한다. 배송지·리뷰·상품내역의 고정 화면 높이 계산을 제거했다.

- 장바구니 빈 화면의 레이아웃 여백 설정을 정리하고, 배송지 편집 모바일 제목 여백과 마이페이지 회원정보 메뉴명을 갱신했다.

## 모바일 결제 수단 중앙 정렬 (2026-11-17)

- 출처: [HOKA 화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 모바일 결제 정보 영역. 기존 PC용 PNG는 60px 프레임 안의 그림이 왼쪽에 있어 프레임만 가운데 정렬해도 로고의 시각 중심이 어긋났다.
- CheckoutPaymentMark는 모바일에서만 원본의 중앙 정렬된 `payment-mobile-*.png`6개를 사용한다. 로고 프레임60×14px, 타일 높이110px, 내부 간격10px, 레이블14px, 3열2행의 타일 간격4px·영역 간격12px을 적용했다. PC는 기존 자산·간격8px·6열을 유지한다.
- 375px 및707px 모바일,1920px PC를 실제 캡처하고 로고 프레임·문구·라디오의 수평 중심과 위치를 비교했다. 브라우저의 세로 스크롤바15px은 시안 폭과 별도로 구분했다. 모바일6개 이미지의 로드, 실제 글리프 Pretendard-Regular, 네이버페이 선택 후 단일 선택 상태를 확인했다.
- 최종 hoka-markup-handoff 검수에서 기존 route-private 소유권·Panda 스타일·공통 Radio와 선택 콜백·PC 기본값을 유지함을 확인했다. 타입 검사와 변경 파일 ESLint·Prettier, Panda 생성, 폼·상태 링크 관련62개 검사가 통과했다. 공통 플랫폼·서비스 요청은 변경하지 않았다.

## 알뜰폰 사업자 모달 글꼴·높이 보정 (2026-11-17)

- 사용자의 PC/MO 검수 명세에 따라 사업자 그룹 제목은 Pretendard16px·500·줄높이24px·자간-0.02em, 본문은14px·400·줄높이21px·자간-0.02em과 검정색을 적용했다. 제목과 본문 간격은 양쪽16px이다. 기존 Typography·ContentHeader를 사용하며 해당 모달의 줄높이만 명시한다.
- 기존 본문 flex 기준에서 약1px의 내부 overflow가 발생했다. 이 안내 모달에만 본문을 자연 높이의 비축소 영역으로 두고 팝업이 높이를 수용하게 했다. 낮은 viewport에서 내용이 잘리지 않도록 팝업 전체의 overflow auto는 유지한다. 공통 terms 유형과 다른 약관 모달의 기본값은 변경하지 않았다.
- 1157×1251 PC에서 모달 높이 약538→582px, 팝업 clientHeight/scrollHeight582/582로 내부 스크롤바가 없는 상태를 캡처했다. 모바일375×812와375×1251에서도 전체 내용이 스크롤 없이 표시됐다. 실제 글리프 Pretendard-Medium·Pretendard-Regular와 모든 그룹의 제목/본문 크기·굵기·줄높이·자간·16px 간격을 확인했다.
- 확인 버튼 닫기, 원래 사업자 보기 버튼 재열기, X닫기를 검증했다. 타입 검사·변경 파일 ESLint/Prettier·관련 계정복구/모달 타입 검사5개가 통과했다. hoka-markup-handoff 기준으로 기존 소유권·시맨틱 제목/본문·모바일 fullscreen·포커스/닫기와 표시 데이터 경계를 유지했다. 실제 인증·요청은 추가하지 않았다.

## 휴대폰 인증 약관 글꼴과 간격 보정 (2026-11-17)

사용자 PC·모바일 검수 의견에 따라 PhoneVerificationContent의 디자인 약관 제목을 Pretendard16px/500/24px, 이전 약관 링크를12px/500/130%·밑줄, 문서 제목을14px/500/21px, 본문을14px/400/21px로 보정했다. 모두 검정과 자간-0.02em을 사용한다. PC 문서 사이 간격은20px이며 모바일24px를 유지한다. 날짜는 기존 PC14px·모바일13px·400·150%·#777과 문서 아래8px를 유지한다. 표시 fixture와 버전 선택 소유권은 그대로다. 작업 트리 출처: src/components/phone-verification/PhoneVerificationContent.tsx.

Codex 검증: 1276×1251 PC, 587×1251·375×812 모바일의 실제 계산 스타일과 캡처를 대조했다. 제목500·본문400, 요청한 줄높이·색상·자간, PC20px·모바일24px·날짜8px를 확인했다. 실제 렌더링 글꼴은 Pretendard Medium/Regular다. 타입 검사와 관련 기존 테스트5개, 변경 파일 ESLint·Prettier를 통과했다.

## 중첩 모달 배경과 이전 약관 시트 보정 (2026-11-17)

ModalDialog는 설치된 Base UI의 Backdrop forceRender 옵션을 사용해 중첩 모달에도 배경을 표시한다. 각 portal의 기존 플랫폼 컨테이너에 상대 위치·z-index100을 적용하여 모달 단위 stacking context를 만들고, 내부 backdrop99·viewport100을 유지한다. 뒤에 열린 배경이 부모 팝업 위에 놓인다. 기본50% 배경과 blur48px는 유지한다. 문서형 모달 공통 footer 버튼 글꼴을 PC·모바일700으로 변경했으며 PreviousTermsPicker의 개별 footer 굵기 지정은 사용하지 않는다.

이전 약관 모바일 시트의 본문334px 고정 높이를 제거하고 내용에 맞춰 늘어나며 작은 화면에서는 본문만 줄어들도록 flex0 1 auto를 사용한다. 안내문은 Pretendard16px/500/24px, 날짜는 Pretendard14px/400/21px·자간-0.02em·검정이다. 날짜 표시의 영문 글꼴 기준1px 이동을 제거하여 목록 끝의 미세한 넘침도 해소했다. 선택·확인·닫기 계약과 PC 날짜 목록 표시는 유지한다. 작업 트리 출처: src/components/common/layouts/ModalDialog.tsx, src/components/common/layouts/ModalDialog.recipe.tsx, src/components/common/molecules/PreviousTermsPicker.tsx.

Codex 검증: PC1276×1251·모바일513×1251에서 부모 약관 위50% 배경과 자식 모달, 닫기 후 부모 유지·이전 약관 버튼 포커스를 캡처와 DOM으로 확인했다. 모바일513×1251·375×812에서는 본문 clientHeight/scrollHeight가283/283으로 스크롤이 없고, 375×400에서는168/283으로 필요한 본문 스크롤과 화면 안 footer를 유지했다. 모바일 안내문16/500/24·날짜14/400/21·버튼700, PC 버튼700을 실제 스타일로 확인했다. 변경 파일 ESLint·Prettier, 타입 검사와 모달 타입 계약 테스트를 확인했다.

## 이전 약관 PC 글꼴 일치 (2026-11-17)

PreviousTermsPicker의 안내문·날짜 스타일을 기존 모바일과 PC가 공유한다. PC 안내문은 Pretendard16px/500/24px, 날짜는14px/400/21px·자간-0.02em·검정이며 기존 영문 글꼴의1px 이동도 사용하지 않는다. 선택·확인과 플랫폼별 모달 계약은 유지한다. 작업 트리 출처: src/components/common/molecules/PreviousTermsPicker.tsx.

Codex 검증: PC1176×1251·모바일513×1251에서 캡처 대조와 실제 계산 스타일로 위 규격을 확인했고, 두 플랫폼 모두 본문 clientHeight/scrollHeight283/283으로 불필요한 스크롤이 없었다. 변경 파일 ESLint·Prettier와 타입 검사를 통과했다.

## 쿠폰 상세 글꼴과 스타일 소유권 보정 (2026-11-17)

사용자 PC·모바일 검수 규격에 따라 CouponManagement의 상세 항목명·상세조건 제목은 Pretendard14px/400/21px·#4D4D4D, 값·원/개 단위는14px/500/21px·검정으로 맞췄다. 상세조건 본문14px/400/21px·검정과 안내13px/400/19.5px·#777을 명시하고 자간-0.02em을 유지한다. 금액·수량·기간 숫자의 기존 영문 글꼴과700은 유지한다. 활성 JSX의 className 스타일은 파일 상단 couponDetailStyles/couponStyles로 이동했다. 주석으로 제외된 등록 마크업은 변경하지 않았다. 작업 트리 출처: src/app/mypage/coupons/_components/CouponManagement.tsx.

Codex 검증: PC1176×1251·모바일513×1251 캡처와 계산 스타일로 항목명·값·본문·안내 규격을 확인했다. 스타일 선언 이동은 값을 보존했으며 변경 파일 ESLint·Prettier와 타입 검사를 통과했다.

## 비밀번호 오류 화면과 모바일 안내 글꼴 (2026-11-17)

제공된 이미지에 맞춰 기존 두 비밀번호 TextFormField에 올바른 비밀번호를 입력해주세요./비밀번호가 일치하지 않습니다. 다시 확인해주세요. 고정 오류를 표시한다. 공통 오류 테두리와 설명 연결을 재사용하고 모바일은 하단 시트·확인 버튼·footer 위 구분선으로 표시한다. 기본 입력 팝업·PC 모달과 보기 토글은 기존 기능을 유지한다. 안내 글꼴은 모바일 Pretendard12px/400/18px·자간-0.02em·검정이며 PC는 기존14px다. 안내문 스타일은 파일 상단 passwordDialogStyles에 두고 기본 입력의8px 간격도 유지한다. 작업 트리 출처: src/app/mypage/profile/_components/ProfileContent.tsx.

초기에는 디자인 연결 재인증 요청으로 사용자 첨부 이미지로 구현했으며, 재연결 후 공식 원본의 하단 시트·필드 오류·12px 안내·footer 구조도 확인했다. PC1176×1251·모바일375×812 캡처와 계산 스타일, 두 오류·invalid·닫기를 확인했다. 타입·변경 ESLint·Prettier·Panda와 관련 기존 테스트5개를 통과했다. 공통 모달·폼을 재사용하고 서비스 동작을 추가하지 않는 인계 기준을 점검했다.

## 문의 모바일 파일첨부 선택 시트 (2026-11-17)

모바일 파일찾기에 누락돼 있던 사진 보관함/파일 선택 시트를 추가했다. [화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 원본을 재연결 후 읽고 204px 시트, 제목20px·700·120%, 상단 손잡이36×4px, 좌우16px, 하단32px, 항목 간24px·아이콘과 문구16px, 문구 Pretendard16px·400·24px·자간-0.02em을 적용했다. 공통 ModalDialog selection/bottomSheet를 재사용하고 실제 이미지·닫힌 폴더 원본 SVG를 로컬 Icon 자산으로 등록했다. 스타일은 InquiryFormContent 상단 attachmentPickerStyles가 소유한다.

사진 입력은 image/jpeg,image/png, 파일 입력은 기존 .jpg,.jpeg,.png를 사용하며 브라우저 파일 입력을 열어 File 목록을 기존 onFilesChange로 전달한다. OS의 보관함 UI를 직접 구현하거나 업로드 요청·서비스 검증을 추가하지 않았다. previewPicker는 초기 표시 fixture다. 작업 트리 출처: src/app/support/inquiries/new/_components/InquiryFormContent.tsx, src/components/common/atoms/Icon.assets.ts, public/images/icon/hoka-attachment-image-regular.svg, public/images/icon/hoka-attachment-folder-regular.svg.

Codex 검증: 모바일375×812에서 시트204px·스크롤 없음·아이콘18×18px의 원본 로드·문구16/400/24·좌측16px와 문구 시작50px를 캡처·실측했다. 두 항목 모두 파일 선택 후 로컬 첨부 목록에 반영됐고 닫기 후 파일찾기 포커스를 확인했다. PC1176px에서는 시트 없이 기존 파일 입력을 여는 동작을 확인했다. 데스크톱 브라우저의 고정 스크롤바15px로 실제 표시 canvas는360px이며 배경에는 기존 문의 폼과 배너가 보인다. 타입·변경 ESLint·Prettier·Panda·IA 생성과 IA 그래프/모달 타입 기존 테스트2개를 통과했다. 마지막 인계 점검에서 공통 모달·폼 재사용, 기존 File 전달 소유권, 페이지 전용 route, 상단 Panda 스타일과 PC 동작 보존을 확인했다.

## 주문 상품 조회 전용 모달과 Panda 소유권 (2026-11-17)

주문 상품 조회의 ModalDialog variant를 selection에서 orderLookup으로 분리했다. ModalDialog.recipe.tsx가 전용 shell과 modalOrderLookupContentRecipe 본문 슬롯을 소유한다. PC640px·각진 팝업·상단40px/좌우32px, 모바일 전체화면·상단24px/좌우16px·하단64px, 기간 탭37px, 주문 헤더16px(PC 펼침20px), 상품 목록 간16px·상하24px, 썸네일64px를 적용한다. 제목은 기존 사용자 공통 기준에 따라 PC24px·모바일20px·700이다. PC footer180×48px 두 버튼과 모바일44px 두 버튼의700을 유지한다. [화면 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)을 구조·스타일과 캡처로 대조했다.

InquiryOrderLookup은 기존 Box/Flex/Stack/VStack을 유지하며 recipe.raw()의 슬롯을 css로 전달한다. Typography·Button·Badge는 생성된 슬롯 클래스를 사용한다. 모달 호출부의 headerProps/popupClassName/footerProps 개별 override와 인라인 css 호출을 제거했다. 상품 요약은 기존 OrderProductSummary의 대체 content 슬롯과64px 이미지를 재사용하며 데이터·선택 소유권을 바꾸지 않는다. 기존 상품명·색상·주문 날짜·더보기 카운터 fixture는 원본 예시와 다르며 보존했다. 공통 selection과 다른 variant 기본값은 변경하지 않았다.

AGENTS.md에 스타일 추출만을 이유로 기존 Panda 레이아웃 컴포넌트를 div/span으로 바꾸지 않는 규칙을 추가했다. 기본 레이아웃·시맨틱·간격·반응형·override를 유지하고 필요하면 raw recipe를 css에 병합한다. 작업 트리 출처: AGENTS.md, src/components/common/layouts/ModalDialog.tsx, src/components/common/layouts/ModalDialog.recipe.tsx, src/app/support/inquiries/new/order-products/_components/InquiryOrderLookup.tsx, src/app/publishing-guide/_components/ModalGuide.tsx.

추가 PC 안내문 검수(Codex, 2026-11-17): 1764×1251에서 첫 문구 Pretendard16px/400/24px·검정·자간-0.32px, 보조 문구14px/400/21px·#777·자간-0.28px·normal을 실측했다. 모바일375px는 기존14px/21px와12px/18px를 유지한다. 두 슬롯에 굵기·자간·normal을 명시했다.

총 건수 숫자는 독립 countNumber 슬롯으로 분리했다. PC1764×1251에서 기존 영문 커스텀 face·16px·700·24px·검정을 실측했고 글리프2개가 커스텀 face로 렌더링됨을 확인했다. 총/건 한글과 모바일14px·400·21px 표기는 유지한다.

## 주문 조회 숫자와 공통 더보기 글꼴 보정 (2026-11-17)

주문 상품 수의 숫자는 PC에서 HOKA 16px/700/24px, 주문번호 행은 HOKA 14px/400/21px와 #777777로 표시한다. 모바일은 기존 Pretendard 14px/400/21px를 유지한다. 공통 Button의 기본 counter 더보기 라벨은 PC에서 16px/700/130%로 표시하며 숫자는 HOKA 16px/130%와 부모 굵기 상속을 사용한다. 모바일과 명시적인 labelProps/counterProps는 유지한다. 스타일 정리 시 기존 Panda 컴포넌트를 보존했다.

1764px·375px 브라우저 계산 스타일과 쿠폰 목록의 공통 더보기 적용을 확인했다. 대상 ESLint와 TypeScript 검사를 통과했다.

## 공통 날짜 범위 입력 (2026-11-17)

주문/배송조회의 날짜 입력을 DateRangeSearch로 추출해 주문 상품 조회 직접설정에도 적용했다. Panda 컴포넌트, 130×36px 둥근 입력, 점 구분 날짜 표시·숫자 편집·네이티브 달력을 유지한다. 조회 버튼은 날짜 입력 컴포넌트에서 분리하고 각 화면 소유자가 배치한다. 문의 화면은 오른쪽에 조회 링크를 표시한다. 날짜 초안과 오류는 호출자가 소유하며 날짜 변경 콜백만 전달한다. 실제 요청은 이 공통 컴포넌트가 실행하지 않는다. 주문 화면의 조회 링크는 기존 onDateSearch를 호출하며 문의 미리보기의 조회 링크는 요청을 실행하지 않는다.

1764px·375px 두 화면에서 숫자 입력의 점 구분 표시, 달력 입력 존재, 입력 크기와 문서 가로 넘침 없음을 확인했다.

날짜 입력의 내부 여백은 좌측 12px·우측 36px, 달력은 우측 12px로 보정했다. 기존 72px 글자 공간보다 넓은 HOKA 날짜 문자열이 잘리던 문제를 80px 글자 공간으로 해소한다.

## 더보기 숫자 굵기 상속 (2026-11-17)

공통 counter 더보기 숫자는 Typography weight="inherit"로 부모 버튼의 굵기를 따른다. HOKA 글꼴과 크기·줄높이는 유지하며 PC 숫자에 별도의 700을 강제하지 않는다.

## 쿠폰 조회와 취소 반품 전용 모달 (2026-11-17)

보유 쿠폰 조회·주문 취소 신청·환불(반품) 신청은 모두 productSelection 하나를 사용한다. 공통 selection/form의 기본 호출자는 유지한다. 기존 모달 외형과 버튼 너비를 ModalDialog.recipe.tsx로 옮겼다. 쿠폰 버튼 PC238×48px, 취소·반품 버튼 PC160×48px이며 모바일은343×42px(375px 화면)이다. PC640px 너비·10px 모서리와 모바일 하단 시트24px 모서리, 본문 PC32px/MO16px 여백을 보존한다. 세 팝업은 productSelectionModal 스타일 객체를 공유하고 쿠폰의 PC 버튼 너비만 --modal-product-button-width로 지정한다. 기존 Panda 컴포넌트·상태·fixture·요청 미연결 계약은 그대로다.

## 상품 선택 입력 본문 공통 recipe (2026-11-17)

productSelection 세 팝업의 본문은 ModalDialog.recipe.tsx의 modalProductSelectionContentRecipe를 사용한다. 공통 슬롯은 본문·섹션·제목·상품 목록/행·필드·안내문·수량·금액 요약/합계이며, 쿠폰은 같은 recipe의 content="coupon", 취소·반품은 기본 claim 구성을 쓴다. modal variant는 추가하지 않았다. 기존 Stack/HStack/Box와 OrderProductSummary·AmountRow·Radio·Checkbox 소유권 및 fixture/로컬 초안·닫기 계약을 유지한다. 쿠폰 펼침과 선택은 기존 상태 소유자가 처리한다.

[디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 해당 페이지와 쿠폰 PC/MO·취소 PC·반품 MO 본문 구조를 읽었다. 공통 상품 행 간격16px·상하16px, 섹션 간격12px(모바일16px), 필드 간격8px·상하8px, 합계 배경#F7F7F9·테두리#E9EAEB를 반영했다. 쿠폰 상품 정보 시작 여백은 PC20px/MO16px, 쿠폰 선택 행은 최소60px이며 목록은 하단8px이다. 쿠폰 제목은 PC20px/700/24px·하단20px, MO16px/600/19.2px·하단16px이다. 취소·반품 주의문은 PC14px/21px, MO13px/19.5px와 #777777를 적용했다. 요약 내부 좌우 여백은 쿠폰20px·신청16px로 구분한다. fixture 상품·수량·금액은 시안 값으로 일괄 교체하지 않았다.

검증: 1920px/375px에서 세 팝업의 계산 스타일·가로 넘침 없음과 캡처를 확인했다. 1764px/375px에서 쿠폰 접기, 신청 상품 체크와 닫기를 확인했고 실제 Pretendard 사용자 폰트 렌더링을 확인했다. 대상 ESLint·TypeScript·Panda 생성·12유형 모달 계약 검사를 통과했다. 마지막 hoka-markup-handoff 점검에서 Panda 유지, 불필요한 래퍼/서비스 추가 없음, 본문 스타일 소유권·간격·폼 경계 보존을 확인했다. 이번 작업에서 프로덕션 빌드는 실행하지 않았다.

## 상품 선택 입력 글꼴 상세 보정 (2026-11-17)

사용자 검수 기준으로 productSelection 제목은 Pretendard PC24px/700/36px·MO20px/700/30px, 안내는 양쪽14px/400/21px·#4D4D4D·자간-0.02em을 명시했다. 신청 본문의 상품 선택 제목은 PC16px/600/19.2px, MO20px/700/24px이며 쿠폰 제목의 별도 규격은 유지한다. 주의문은 PC14px/400/21px, MO13px/400/19.5px·#777777이다. 금액 라벨과 사유 선택 후 확인은 Pretendard14px/400/21px·검정이며, 준비된 금액 문자열에서 숫자와 원 단위를 분리해 숫자만 HOKA14px/500/21px로 표시한다. 단위·안내 문구는 한국어 폰트를 유지하며 계산과 데이터 값은 변경하지 않았다.

1764px·512px에서 취소·반품 및 쿠폰 직접 상태의 계산 스타일과 가로 넘침 없음을 확인했다. 안내문14px·#4D4D4D, 모바일 상품 선택20px·700, 상품금액 숫자14px·500, 라벨/사유14px·400·검정을 실측했다. ESLint·TypeScript·Panda 생성을 통과했다.

## 상품 선택 입력 합계 글꼴 (2026-11-17)

공통 summaryTotal 슬롯은 합계 라벨을 Pretendard14px/500/21px·자간-0.02em·검정으로 표시한다. 합계 숫자는 PC Pretendard16px/600/19.2px·자간-0.02em, 모바일 HOKA16px/700/16px·기본 자간으로 표시하며 오른쪽 정렬한다. 기존 AmountRow와 신청 화면의 합계 구조를 그대로 사용하며 공유 AmountRow의 다른 사용처나 준비된 금액은 변경하지 않는다. 1764px·512px 쿠폰·반품 화면에서 라벨과 숫자의 계산 스타일을 확인했다. 대상 ESLint·TypeScript·Panda 생성을 통과했다.

쿠폰 장바구니 요약의 일반 금액(주문금액·할인금액·상품할인·장바구니 할인)은 공통 summaryBody에서 font-weight500을 적용하며 취소·반품의 일반 금액도 동일하게 적용한다. 총 결제 금액의 PC600/MO700은 유지하고 전역 AmountRow 기본값은 변경하지 않는다.

일반 금액 굵기500은 productSelection 공통 summaryBody가 소유한다. 쿠폰 전용 옵션에는 합계 내부 여백 차이만 유지한다. 숫자 슬롯의 HOKA500과 총액 PC600/MO700 규격은 유지한다.

## 검색 결과 닫기 이전 페이지 복귀 (2026-11-17)

ProductListingPage의 검색 결과 닫기는 /products 고정 push 대신 Next router.back()으로 이전 브라우저 이력으로 복귀한다. 일반 헤더 SearchOverlay 닫기는 기존 로컬 열림 상태만 해제하며 URL 이동을 추가하지 않는다. 556px 모바일에서 주문/배송조회와 FAQ 각각의 검색 추천어 진입 후 결과 닫기가 원래 URL로 복귀함을 확인했다. 일반 검색 팝업의 직접 닫기도 URL을 유지했다. 검색 결과 내 추가 탐색 이력과 외부 직접 진입 시 복귀 대상은 브라우저 이력에 따른다. 별도의 이전 경로 저장·상품 목록 대체 이동은 추가하지 않았다. 대상 ESLint·TypeScript를 통과했다.

## ModalDialog 기본 유형 (2026-11-17)

사용자 요청으로 ModalDialog의 variant를 생략하거나 undefined로 전달하면 alert로 해석한다. 후속 호환 요청으로 기존 children 본문도 모든 유형에서 허용하며 생략 시 alert shell을 적용한다. message/description 정형 본문과 children은 동시에 전달할 수 없다. 정형 본문의 feedback과 confirm 결과형 intro 계약 및 기존 액션 계약은 유지한다. children은 호출자가 지정한 요소와 개별 스타일을 그대로 렌더링하고 message용 h3·description 슬롯으로 재구성하지 않는다. 출처: 사용자 요청 및 `src/components/common/layouts/ModalDialog.tsx` 작업 트리, Codex 작성(2026-11-17). 이전의 필수 variant 및 alert/confirm custom children 금지 설명은 이 호환 계약으로 대체한다.

## 주문내역 마일리지 안내 삭제 (2026-11-17)

CheckoutDiscountSummary에서 실 결제금액 최대30% 사용 안내와5,000점 이상·100점 단위 사용 안내를 삭제했다. 기존 쿠폰 안내 두 문구와 준비된 금액·조회 버튼은 유지한다.

출처: 사용자 첨부 Slack 화면과 src/app/checkout/_components/CheckoutDiscountSummary.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-17T07:42:10.485Z. 기존 generated·source_revision·draft 이력은 보존한다.

## 전화번호 하이픈 표기 규칙 (2026-11-17)

전화번호는 공백 없는 하이픈 표기를 기본으로 하며 디자인의 점·공백 구분보다 우선한다. 번호 자체와 지역번호·대표번호 자리수는 유지한다. 주문서 CheckoutShipping의 연락처 2곳과 orders.data.ts의 주문내역 연락처 9곳을 변경했다. 라우트·상호작용·스타일은 변경하지 않았다. 작업 트리 출처: AGENTS.md, src/app/checkout/_components/CheckoutShipping.tsx, src/components/orders/orders.data.ts. 정규식으로 src를 재검색하여 점 구분 전화번호가 남지 않았음을 확인했다.

## 주문서 피드백 반영 (2026-11-17)

장바구니 쿠폰 제목은 정적 Box로 표시하고 접기 버튼·아이콘·cart 펼침 상태를 제거했다. 금액 요약은 항상 렌더하며 상품 쿠폰의 개별 접기와 라디오는 유지한다. CheckoutForm의 PC 동의 숨김 wrapper를 제거해 기존 동의 두 항목을 PC·모바일 모두 표시한다. 배송 요청 기본값은 door(문 앞에 놓아주세요)이며 택배기사 안내 문구는 선택지에서 제거했다. CheckoutDiscountSummary의 마일리지 두 문구 삭제는 작업 시작 전부터 스테이징되어 있어 그대로 보존했다. 주문 요청·계산·동의 검증은 추가하지 않았다. 별도 최신 설계서는 제공되지 않아 기존 동의 컴포넌트를 복원한 범위이며 설계서와의 세부 대조는 수행하지 않았다.

출처: 사용자 첨부 Slack 대화·화면과 위 working_tree_sources의 checkout 소스. 기록: codex/gpt-6, 2026-11-17T07:38:24Z. 기존 generated·source_revision·draft 및 과거 검증 이력은 보존한다.

## 매장 찾기 목록 시안 보정 (2026-11-17)

[HOKA 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/)의 매장 찾기를 반영하되 사용자 최종 요청으로 서울·인천·경기 지역 탭은 표시하지 않는다. 공통 SupportTabs는 변경하지 않았다. 서울 예시 매장 세 곳의 명칭·주소·전화번호·영업시간은 미확정 표시 fixture이며 실제 영업 정보로 확정하지 않는다. 화면 데이터 소유자의 `[ 개발팀 바인딩 ]` 주석에 교체 책임과 API·지도 미연결을 명시했다.

매장명은 PC Pretendard 22px·900·26.4px, 모바일 20px·700·24px이다. 본문은 PC 16px·24px, 모바일 14px·21px이며 구분선은 #E9EAEB 1px이다. 목록 행은 PC 40px(첫 행 상단 0), 모바일 32px 여백이며 제목과 정보 사이 20px/16px, 주소와 연락처 사이 12px/8px이다. 모바일 전화 밑줄·tel 링크를 유지한다.

검증: 1920px·375px 브라우저에서 지역 탭 0개·매장 3개, 실제 계산 글꼴·행간·구분선을 확인하고 양쪽 스크린샷을 시각 검토했다. 모바일 매장명 글리프는 로컬 Pretendard-Bold face를 사용한다. 기존 홍보 배너·공통 헤더/푸터는 유지하여 Figma 전체 프레임과 상단 시작 위치는 다를 수 있다. 변경 파일 ESLint·Prettier, Panda 생성·전체 타입 검사·최종 Next production build를 통과했다. 서비스 조회·요청 상태 검증은 이번 표시 작업 범위가 아니다.

## 매장 목록 Panda 스타일 이름 정리 (2026-11-17)

`src/app/support/store/_components/StoreContent.tsx`의 정적 레이아웃 스타일을 같은 파일 상단 `styles`의 storeList·storeItem·storeDetails·contactDetails·contactRow로 모았다. Stack·HStack·ContentSection과 기존 의미 태그를 유지하며 패턴/기본 gap과의 병합 순서를 보존하도록 css.raw 객체를 css prop에 전달한다. body·phoneLink는 기존 className을 유지한다. 라우트·표시 데이터·전화 링크·영업시간 조건은 변경하지 않았다.

변경 파일 ESLint·Prettier, Panda 생성과 전체 타입 검사를 통과했다. 브라우저에서 375px·1920px 각각 목록 하위 36개 요소의 태그·내용·위치·크기와 display·방향·gap·padding·margin·구분선·font·color를 변경 전후 비교해 동일함을 확인했다.

## 매장 목록 검수 타이포 보정 (2026-11-17)

사용자 브라우저 주석 규격에 따라 StoreContent의 매장명 색상을 #000000으로 명시하고 본문·전화번호·운영시간을 language="ko"로 지정해 숫자도 Pretendard Regular·자간 -0.02em으로 표시한다. body·phoneLink의 색상은 #4D4D4D, 행간은 1.5다. 기존 레이아웃·표시 데이터·전화 링크·영업시간 조건과 경로는 유지한다. 작업 트리 출처: src/app/support/store/_components/StoreContent.tsx.

PC 1305px에서 매장명22px/900/26.4px·자간-0.44px, 본문16px/24px·자간-0.32px와 간격20/12/6px를 확인했다. 모바일375px에서 매장명20px/700/24px·자간-0.4px, 본문14px/21px·자간-0.28px와 간격16/8/4px를 확인했다. 두 플랫폼의 제목색은 검정, 정보색은 rgb(77,77,77)이며 모바일 전화번호 실제 글리프는 Pretendard-Regular다. 변경 파일 ESLint·Prettier, Panda 생성·전체 타입 검사를 통과했다.

## 모바일 전체 검색 결과 페이지 통일 (2026-11-17)

모바일 `/search?q=...`는 PC와 같은 일반 상품 검색 결과 레이아웃을 사용한다. 검색 전용 fixed 전체 화면·입력창·닫기 버튼을 제거하고 공통 헤더와 푸터를 표시한다. 재검색은 공통 헤더 검색 팝업에서 수행한다. 모바일 결과 제목 옆 필터 버튼과 필터 시트의 정렬·적용, PC 정렬 및 준비된 표시 데이터 경계는 유지한다. 이전 검색 결과 닫기 복귀 설명은 이 변경으로 대체하며 일반 검색 팝업의 로컬 닫기는 유지한다.

출처: `src/components/catalog/ProductListingPage.tsx`, `src/context/ShopShell.tsx` 작업 트리; Codex 작성, 2026-11-17. TypeScript와 대상 ESLint·Prettier를 통과했다. 브라우저에서 PC Clifton 결과 2건과 정렬, 390px 모바일 일반 결과·필터 버튼 및 검색 패널 미표시를 확인했다. 실제 검색 API는 연결하지 않았다.

## EmptyState recipe와 선택적 기본값 (2026-11-17)

EmptyState의 standard/minimal/plain/page/content 스타일은 같은 atoms 폴더의 EmptyState.recipe.tsx로 옮겼다. root/text/icon/action 슬롯을 사용하고 기존 Box/Grid/Stack, 제목·설명의 Typography, compound API와 .empty-state__* 클래스는 유지한다. Root action은 기존처럼 별도 margin이 없으며 독립 EmptyState.Action만 mt=2를 사용한다. page의 action 유무에 따른 gap=8/4, page/content 문구 최대 폭520/320px, content 최소 높이 PC267/MO154px도 유지한다. layoutProps는 recipe.raw 결과 뒤에 css.raw로 병합하며 모바일 기본값 뒤에 호출자의 _mobile을 적용한다. 서비스·데이터·콜백 소유권 변경은 없다.

variant는 선택적이며 생략과 명시적 undefined 모두 standard다. 컴포넌트 파라미터의 기본값과 recipe.defaultVariants에 같은 값을 등록했다. 선택적 표시 옵션을 정리할 때 이중 기본값 선언·기존 호출자 호환·생략/undefined/명시적 variant 검사를 수행하도록 AGENTS.md와 인계 스킬 component-quality 규칙에 반영했다. 의도적으로 필수인 판별자나 서비스 입력에는 기본값을 만들지 않는다. Modal 소스는 이번 변경 대상이 아니며 개발팀에서 보고한 오류의 진단 로그가 없어 원인을 확정하지 않았다.

최근 본 상품 빈 화면·마이페이지 주문 요약 빈 영역·주문 빈 목록·쿠폰 빈 목록·문의 빈 목록을1440×900과375×900에서 변경 전후 비교했다. 10개 경우 모두 측정한 요소 위치·크기·여백·글꼴 값이 같았다. 최근 본 상품 PC/MO 스크린샷을 직접 확인했고 모바일 가로 넘침이 없었다. 변경 파일 ESLint/Prettier, TypeScript와 Panda 생성 및 EmptyState/ModalDialog 타입 계약 검사2개를 통과했다. 전체 lint는 변경하지 않은 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef8건으로 실패했다. 전체 소비자 시각 검증이나 보고된 개발팀 환경의 오류 재현을 의미하지 않는다. 상세 계약은 [빈 상태 가이드](error-empty-guide.md#emptystate-기본값과-recipe-2026-11-17)를 따른다. 출처: 사용자 요청, 위 작업 트리와 Codex의 실제 검사(2026-11-17).

2026-11-17 추가 검증: npm run build가 TypeScript와 정적 페이지164개 생성을 포함해 통과했다. 기존 서비스·라우팅·플랫폼 소유권과 화면별 override를 유지하는 인계 스킬 검토도 수행했다.

## EmptyState 화면별 layout 통합 (2026-11-17)

사용자 요청으로 EmptyState 호출부의 layoutProps와 전용 className·주문 부모의 제목 선택자를 EmptyState.recipe.tsx의 layout 옵션 및 title/description 슬롯으로 옮겼다. variant는 standard/minimal/plain/page/content 그대로이고 layout의 생략·undefined 기본값은 default다. 컴포넌트 파라미터와 recipe defaultVariants에 같은 기본값을 등록한다. 기존 variant="standard"는 사용자의 후속 지시에 따라 주문 목록에 명시한 채 유지하며, 생략 허용과 명시값 삭제를 구분한다.

layout은 default, history, wishlist, restock, address, embeddedAddress, reviews, catalog, search, inquiries, faq, orderSummary, orders, launch, runningSession, productInquiry, inquiryBoard다. 호출자는 값 대신 배치 이름을 선택한다. history 계열의 기본 스타일 객체는 공유하고 실제 다른 모바일 여백·높이만 분기한다. 기존 화면·props·compound API와 Typography의 web/mo/as/variant 계약, 데이터·로컬 상태·콜백과 Panda 컴포넌트는 유지한다. layoutProps와 public className은 기존 외부 호출 호환을 위해 남기되 운영 호출에서 layoutProps를 사용하지 않는다.

Panda Stack/Grid/Box의 기본값과 충돌하지 않도록 recipe.raw의 root/text/icon/action 스타일을 기존 primitive의 css에 병합한다. 이 primitive는 최종 DOM className을 생성한다. title/description은 recipe 슬롯을 css로 생성해 기존 Typography className에 적용한다. 기본/예외 atomic 클래스를 따로 만들어 같은 속성으로 경쟁시키지 않는다. Typography의 별도 소유권 때문에 필요한 제목 예외는 좁은 && 범위를 사용한다. 주문 모바일400은 같은 모바일 조건에서 명시하고, 러닝세션은 padding shorthand 대신 pt/pb/px=0을 지정해 standard 기본 padding이 남지 않게 했다.

당시 FAQ의 미생성 py15는 실제 화면의 상하 0px으로 명시했다. 이후 11월 30일 FAQ 검수에서 기본 여백을 적용했다. 런칭 모바일 굵기는 실제600을 명시하고 PC900·MO22px을 보존했다. 상위 영역이 소유하는 간격·부모 최소높이와 외부 action 안의 버튼/너비는 해당 소유자에 유지한다. [FAQ 검색 결과 없음 여백](#faq-검색-결과-없음-여백-2026-11-30).

### FAQ 검색 결과 없음 여백 (2026-11-30)

FAQ 검색 결과 없음은 `EmptyState`의 기본 `standard` 스타일을 사용한다. `faq` 레이아웃은 기존 안내문 글자 크기 PC 14px·모바일 12px을 적용하고 상하 여백은 공통 기본값인 위 96px·아래 160px을 따른다. 출처는 사용자 브라우저 코멘트와 `EmptyState.recipe.tsx` 작업 트리다.

Codex가 2026-11-30 KST에 PC 1440px·모바일 390px에서 기본 FAQ 검색과 빈 상태 미리보기의 여백·글자 크기, 가로 넘침 없음을 확인했다.

19개 기존 상태 URL의 PC1440×900/MO375×900 총38개 경우에서 root/title/직접 자식의 측정 위치·치수·스타일이 변경 직전과 일치했고 가로 넘침이 없었다. 상품 목록 PC·러닝세션/주문/런칭 모바일 스크린샷을 직접 확인했다. 전체 TypeScript, 대상 ESLint·Prettier, Panda 생성과 EmptyState/ModalDialog 타입 검사2개를 통과했다. 전체 lint는 변경하지 않은 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef8건으로 실패했다. 미연결 embedded 빈 배송지와 InquiryBoard default 분기는 소스/타입만 검토했으며 런타임 검증으로 기록하지 않는다. 출처: 사용자 요청, 두 EmptyState 및 변경 호출부의 현재 작업 트리, Codex 실제 검사.

2026-11-17 layout 통합 최종 빌드: npm run build의 컴파일·TypeScript·정적 페이지164개 생성이 통과했다. 마지막 구조 검토에서 기존 Panda primitives·시맨틱·상태/콜백·명시 variant와 기본값의 보존을 확인했다.

## EmptyState 타이포 클래스와 빈 안내 통합 (2026-11-18)

사용자 요청으로 EmptyState 호출부에 남아 있던 titleProps/descriptionProps의 variant·web·mo·weight·tone을 EmptyState.recipe.tsx의 타이포 슬롯 recipe로 옮겼다. TypeScript AST로 src 전체를 확인한 결과18개 파일·20개 호출에서 스타일용 titleProps·descriptionProps·layoutProps·className은 남지 않았고 titleProps에는 필요한 as만 유지한다. 정상 목록·헤더·상품 카드의 Typography는 빈 상태와 다른 소유자이므로 유지한다.

기본 title heading7은 PC28px·모바일16px이고, 상품내역·리뷰·배송지·러닝세션은 기존 mo=headingKr5 때문에 모바일22px·900이었다. 문의·FAQ·검색·상품문의는 heading 대신 작은 body 스케일과 tertiary/subtle/primary 색을 요구했다. 설명은 기본16px와 일부 화면의 모바일14px 차이가 있었다. 이전 작업이 배치만 옮기고 Typography 선택을 호출부에 남긴 것이 별도 props가 계속 있던 원인이다. 그 밖에 Typography의 한글 자동 선택과 translateY(1px), 기본 inherit 색도 시각 결과의 일부였다. 라이브러리 전체를 바꾸지 않고 EmptyState의 시각 스타일만 같은 토큰으로 recipe에 명시했다.

EmptyState는 준비된 화면에서 scale variant 없는 Typography에 합성된 슬롯 className을 적용한다. getEmptyStateStyles가 언어 기본값·layout 타이포·기존 슬롯 예외를 클래스 생성 전에 병합한다. 혼합 ReactNode/Fragment의 한글 포함 여부에 따라 기존 HOKA/Pretendard 선택과 자간·줄높이·1px 이동을 보존한다. 언어 기본값은 layout의 body 줄높이와 모바일 굵기를 덮어쓰지 않도록 먼저 병합한다. 기존 외부 titleProps/descriptionProps 스타일 override가 있으면 종전 Typography 경로를 사용하여 호환을 보존한다. 독립 EmptyState.Title/Description/Icon/Action 계약과 기존 variant="standard", 생략/undefined 기본값도 유지한다.

장바구니·주문서·취소/반품의 독립 빈 안내는 불가능한 구조가 아니라 과거 별도 마크업이었다. 사용자 후속 지시로 공통 EmptyState의 cart/checkout/claimHistory layout에 이관했다. icon ReactNode 슬롯을 추가하여 장바구니의 기존24px 아이콘을 그대로 전달한다. root/text의 Stack, 장바구니 액션의 HStack, 빈 취소 내역의 Box/grid와 span·주문서 section/p 및 원래 링크/두 버튼·이동 경로를 보존한다. cart의 외부 action 직접 자식 Box 너비는 해당 layout의 좁은 자식 선택자가 소유한다. 배송지의180/322px 버튼 영역도 actionContent 슬롯으로 옮겼다. 표시 데이터·상태·콜백·서비스 연결은 변경하지 않았다.

기존19개 URL과 추가3개 URL을1440×900/375×900에서 변경 전후 비교한44개 경우의 root/title/직접 자식/텍스트 자손 위치·치수·계산 스타일이 일치했고 가로 넘침이 없었다. 영문 제목·혼합 한글 Fragment·영문 리뷰·기존 제목/설명 override·inquiryPreview·기본 설명7가지의 PC/MO14개 비교도 이전 Typography의 크기·굵기·줄높이·자간·색·이동·태그와 일치했다. 일시 검증 route는 삭제했다. 장바구니 PC/MO, 주문서·취소 내역·최근 상품 MO, FAQ PC 캡처를 직접 확인했다. 문의 미리보기의 실제 빈 목록 URL 연결과 embedded 배송지 전체 조합 검증은 이번에 추가하지 않았다.

대상 ESLint/Prettier·TypeScript·Panda·관련 검사3개와 production build(164개 정적 페이지)가 통과했다. 전체 lint는 변경하지 않은 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef8건 때문에 실패했다. 신규 서비스 요청이나 전송을 구현하지 않았으며 이 검증은 전체 서비스 바인딩 확인을 의미하지 않는다. 출처: 사용자 요청과 주석 질문, 위 파일·EmptyState 호출부·tests/empty-state-types.test.mjs의 작업 트리, Codex의2026-11-18 실제 검사.

## EmptyState 안내문 p 기본값 (2026-11-18)

사용자 지시에 따라 EmptyStateRoot의 일반/legacy 기본 제목과 독립 EmptyState.Title의 기본 as를 p로 변경했다. 기존 호출의 span/h2 지정도 p로 맞춘 뒤 중복 titleProps={{ as: 'p' }}11곳을 제거했다. 외부 명시 as API는 호환을 위해 유지하되 현재 src의20개 EmptyState 호출은 기본 p를 사용한다. 설명도 기존 p다. recipe·variant·layout·명시 standard·콜백은 유지한다. Cart/런칭/주문/리뷰/문의/러닝세션의 PC1440·MO375 총12개 경우에서 제목이 P인 것을 확인하고 태그 이외의 측정 위치·치수·스타일이 직전과 일치했다. 대상 ESLint·Prettier·TypeScript와 EmptyState 계약 검사2개가 통과했다. 이 태그 변경으로 전체 빌드는 다시 실행하지 않았다. 출처: 사용자 요청, EmptyState.tsx 및 해당 호출부 작업 트리, Codex 실제 검사.

## 마이페이지 메인 최신 시안 반영 (2026-11-18)

PC·모바일 메인에서 주문 배송 요약을 제거하고 회원 요약과 메뉴를 이어 배치했다. 쿠폰 ticket-simple-solid·관심상품 heart-solid 아이콘은 18px, 라벨과 아이콘 사이는 8px이다. 모바일 위젯 라벨은 16px, 본문 행간은 1.5이며 PC 메뉴 제목 아래16px·헤더52px·메뉴 행56px을 적용한다. 이름과 단위의 아래 정렬, 모바일 등급 R의700 굵기도 시안에 맞췄다. PC·모바일 시안의 관심상품 숫자는28/6으로 달라 기존 공통 fixture6을 유지한다. API·로그아웃 연결 계약은 변경하지 않았다.

출처: [마이페이지 메인 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), src/app/mypage/_components/MyPageContent.tsx, src/app/mypage/mypage-home-data.ts, src/components/common/atoms/Icon.assets.ts, public/images/icon/ticket-simple-solid.svg, src/types/component-contracts/app-mypage-page.d.ts 작업 트리. Codex, 2026-11-18. PC1920·모바일375에서 아이콘18px·주문 요약 없음·로그아웃 확인창을 검사했고 모바일 최종 화면의 가로 넘침이 없었다. 브라우저 세로 스크롤바15px과 기존 홍보 배너는 디자인 프레임과의 전체 좌표 차이로 구분한다. 관련 ESLint·TypeScript·Panda 검사 통과. 프로덕션 빌드는164개 페이지 생성까지 통과했으며 이후 지역 타이포 클래스 보정에는 Panda를 재생성했다. 최종 인계 검토에서 기존 페이지 전용 소유권·Panda primitive·탐색 링크·로그아웃 로컬 상태를 유지했다.

## 브랜치 병합 충돌 해결 (2026-11-18)

origin/pub-psh-1015의 ReviewsContent 이동·리뷰 표시 구조와 현재 브랜치의 EmptyState recipe/layout 계약을 함께 유지했다. 새 리뷰 화면에 reviews layout을 연결하고 주소 목록의 동일한 embedded 배치 중복 override를 제거했다. page 유형 모바일 액션의 전체 너비는 보존했다. 출처: 두 브랜치 병합과 해당 컴포넌트 작업 트리. TypeScript와 충돌 대상 ESLint, staged OKF 검사를 통과했다. 브라우저 시각 검증은 수행하지 않았다.

병합 후 기존 미커밋 EmptyState 슬롯·타이포 작업을 복원하고, 삭제된 MyPageReviewsContent의 titleProps 제거는 ReviewsContent로 이관했다. 주소 액션 폭은 상대 브랜치의 모바일 100%를 recipe에 반영했다. 복원 후 TypeScript·대상 ESLint·EmptyState 타입 검사 2건 통과. 원래 미커밋 작업은 커밋하지 않았다. 복원 원본은 codex-pre-merge-pub-psh-1015 stash에 보관한다.

## 빈 장바구니 제목과 추천 영역 간격 검수 (2026-11-18)

사용자의 브라우저 주석 수치를 기준으로 EmptyState.recipe.tsx의 cart 제목을 Pretendard·normal·900·PC28px/MO22px·행간1.2·자간-0.02em·검정·가운데 정렬로 변경했다. p 태그와 icon/action 및 다른 layout의 스케일은 유지한다. EmptyState와 추천 상품 사이의 간격은 두 영역을 소유하는 CartEmptyContent의 기존 Stack gap으로 PC96px/MO72px을 적용했다. column 흐름의 세로 간격이므로 상품 카드 사이 간격은 변경하지 않는다.

PC1538×1251·MO375×812에서 제목28/22px·900·행간33.6/26.4px·자간-0.56/-0.44px·검정·가운데 정렬을 측정했고 실제 glyph font는 Pretendard-Black이었다. 부모 row-gap 및 두 영역 bounding rect 차이는 정확히96/72px이며 가로 넘침은 없었다. 최종 PC/MO 캡처를 직접 확인했다. 대상 ESLint·Prettier·Panda 생성과 기존 EmptyState 검사2개가 통과했다. 이번 스타일 변경으로 전체 빌드나 다른 전체 화면 검증은 재실행하지 않았다. 출처: 사용자 브라우저 주석과 EmptyState.recipe.tsx·CartEmptyContent.tsx 작업 트리, Codex 실제 확인.

## 빈 장바구니 상단·버튼 간격 검수 (2026-11-18)

추가 사용자 브라우저 주석에 따라 빈 장바구니의 헤더 아래 안내 영역 시작 간격을 PC72px/MO40px로 조정했다. 기존 OrderPageLayout.paddingTop 옵션을 /cart/preview-empty에서 명시해 다른 주문/결제 화면의 기본 여백은 바꾸지 않는다. EmptyState.recipe.tsx의 cart root gap은 PC48→40px, MO32px 유지로 아이콘/문구 그룹과 버튼 사이를 맞췄다. 추천 영역까지의 기존96/72px와 제목28/22px·900은 유지한다.

PC1538×1251·MO375×812에서 main padding 및 header bottom→빈 영역 top이72/40px, 문구 그룹 bottom→버튼 top과 root row-gap이40/32px임을 실제 측정했다. 추천 영역 간격96/72px와 가로 넘침 없음도 확인했고 PC/MO 캡처를 직접 검토했다. 제목의 기존 translateY1px은 유지하므로 글리프 박스 대신 배치 그룹 간 gap을 기준으로 확인한다. 대상 ESLint·Prettier·Panda와 기존 EmptyState 검사2개를 통과했다. 출처: 사용자 두 브라우저 주석, src/app/cart/preview-empty/page.tsx·src/components/common/atoms/EmptyState.recipe.tsx 작업 트리와 Codex 실제 확인.

## 기획에 없는 주문서 빈 화면 제거 (2026-11-18)

사용자 기획 범위 확인에 따라 주문서 상품 없음 전용 경로와 CheckoutEmptyState, preview 상태 분기 및 공통 EmptyState의 checkout 전용 스타일을 제거했다. IA 171의 해당 보조 링크·소스 등록도 제거하고 정식 명령으로 의존 그래프를 갱신했다. 기본 주문서와 다른 주문서 상태 경로는 유지한다. 위의 빈 주문서 통합·검증 기록은 삭제 전 이력이다. 출처: 사용자 검토와 현재 작업 트리.

## 검색 결과 없음 제목·설명 분리 (2026-11-18)

검색 빈 결과의 Fragment와 br을 title·description으로 분리했다. EmptyState의 search layout recipe가 제목 PC28px/MO22px·900·행간120%·검정, 설명 PC16px/MO14px·400·행간150%·#4D4D4D, 자간-0.02em과 문장 간격16px을 소유한다. PC 상단160px, 모바일 상하96px 최소 여백과 남은 콘텐츠 높이를 이용한 중앙 배치를 적용한다. 공통 기본 variant와 다른 layout, 데이터·상태 소유자는 유지했다. 기준은 [검색 결과 없음 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 사용자 제목·설명 분리 요청이다.

PC1920×1080/MO375×812에서 별도 p 두 개, 계산 타이포·간격16px과 실제 Pretendard Black 제목 글리프·가로 넘침 없음을 확인하고 스크린샷을 검수했다. 공통 홍보 배너·헤더·스크롤바 차이는 유지한다. 전체 화면의 픽셀 일치를 의미하지 않는다. 타입 검사·관련 테스트2개·수정 파일 lint 통과. 기존 스테이지는 유지하고 이번 변경은 작업 트리에만 반영했다.

## EmptyState 제목 한 단계 축소 (2026-11-18)

사용자 공통 결정에 따라 heading형 제목의 PC28px→22px·900, 모바일22px→20px·700을 적용했다. 공통 기본 제목·큰 모바일 제목과 cart/search override를 같은 recipe에서 갱신하고, 본문형 안내 및 설명 타이포는 유지한다. 앞선 시안 수치보다 이번 사용자 결정이 우선한다. 기본 variant와 명시적 standard는 유지했다. 장바구니 PC1440/MO375에서 계산 글자 크기22/20px·굵기900/700·행간26.4/24px과 가로 넘침 없음을 확인했다. 수정 recipe lint·관련 타입 테스트2개가 통과했다. 기존 스테이지는 유지하고 이번 변경은 작업 트리에 둔다. 출처: 사용자 브라우저 검토와 현재 recipe·타입 테스트.

## EmptyState 고정 디자인 규칙 (2026-11-18)

2026-11-27 상품리뷰 브라우저 주석의 사용자 공통 수정 요청에 따라 heading형 제목은 PC 20px·모바일 18px, 양쪽 모두 Regular(400)·행간 120%로 표시한다. `src/components/common/atoms/EmptyState.recipe.tsx`에서 기본과 launch의 제목 크기를 공유하고 cart·search·history는 공통 크기를 따른다. 본문형 안내, 설명, 독립 compound title과 명시적 타이포 override는 기존 계약을 유지한다. 화면 기본 규칙은 [AGENTS.md](../../AGENTS.md#emptystate-fixed-design-rule)에 기록한다.

출처는 사용자 요청과 첨부된 상품리뷰 피드백, `EmptyState.recipe.tsx` 작업 트리다. Codex가 PC 1440px과 모바일 390px에서 리뷰 두 빈 상태, 장바구니, 검색, 런칭의 제목 굵기 400과 크기·행간을 확인했다. 공지사항의 본문형 안내는 PC 16px·모바일 14px·굵기 400이었다.

## 주문 조회 없음 PC 시안 반영 (2026-11-18)

현재 [HOKA 화면 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 주문 상품 없음 화면과 사용자 브라우저 주석을 기준으로 OrdersList.tsx의 빈 목록에서도 PC 표 헤더를 표시한다. 빈 화면의 필터/표 간격32px, 표 헤더 높이67px·컬럼536/108/200px·상단2px/하단1px 검정선, 제목 Pretendard20px·700·행간24px·자간-0.02em·검정색을 적용했다. 상품이 있는 목록의 기존 표 스타일은 유지한다.

EmptyState.recipe.tsx의 orders layout만 PC 높이267px·가로/세로 중앙 정렬·하단 #E9EAEB 1px, 본문16px·400·행간24px·자간-0.02em·#4D4D4D로 변경한다. 모바일은 기존 padding96/160px·헤더 숨김·필터 배치를 유지하되 후속 사용자 지정에 따라 안내문14px·400의 행간만 기존18.2px에서21px로 수정한다. 본문형 안내이므로 heading 고정 디자인 규칙은 적용하지 않는다. OrdersStatus.tsx의 PC 조회 버튼은 날짜 입력과 수직 중앙 정렬하고 모바일 start 정렬은 유지한다. 공유 필터를 사용하는 기본 주문/취소 내역에도 PC 정렬이 적용된다.

실제 검증: PC1920/1440과 MO375에서 계산 스타일·위치·스크린샷, PC 컬럼536/108/200px·빈 영역267px·버튼/날짜 중심차0px, 안내문 PC16/24px·MO14/21px와 Pretendard-Regular 실제 글리프 사용을 확인했다. 기본 주문 목록과 취소/반품 빈 화면도 PC1440/MO375에서 확인했으며 가로 넘침은 없었다. 대상 ESLint·Prettier·TypeScript·Panda와 기존 EmptyState 계약 검사2개가 통과했다. 전체 lint/프로덕션 빌드는 실행하지 않았다. 초기 모바일 전후 자동 비교는 탐색 timeout으로 완료되지 않았으므로 픽셀 보존 검증으로 기록하지 않는다. 최종 모바일 화면과 원래 소스의 배치 계약을 확인했다.

출처: 사용자 요청/브라우저 주석, 위 세 소스의 현재 작업 트리 및 현재 시안 읽기 결과. 기존 route·fixture·표시 데이터/콜백 계약은 유지하며 서비스 연결 경계는 바꾸지 않았다. hoka-markup-handoff 최종 검수에서 기존 소유자·Panda 배치·명시 standard와 로컬 조작/PC·MO 경계를 확인했다. 기록: Codex, 2026-11-18.

## 공용 기간·날짜 조회 UI (2026-11-18)

DateRangeSearch는 기간 버튼, 상시 날짜 입력과 조회 버튼을 함께 소유한다. 2026-11-27부터 PC·모바일 공통 기간 순서는 1개월·3개월·6개월·1년·직접설정이다. 순서의 출처는 `src/components/common/molecules/DateRangeSearch.tsx`의 `periodOptions`다. 주문/취소 목록과 문의 주문 상품 조회 모달이 직접 사용하며 OrdersStatus의 전달용 OrdersFilters는 제거했다. 모달 recipe의 tabs/tab 스타일은 공용 소유자로 이동했다. PC inline 배치와 PC/MO stacked 배치를 지원하며 layout 생략·undefined의 기본값은 inline(PC 한 줄/MO 두 줄)이다. 함수 매개변수와 Panda cva defaultVariants에 같은 기본값을 선언한다. 모달은 stacked를 명시한다. 날짜130×36px, 날짜 사이6px·조회와24px, 세로 배치는24px 간격을 사용한다. 조회 버튼과 날짜는 모든 플랫폼에서 수직 중앙 정렬한다.

화면 소유자가 DateRangeValue { period, start, end } 초안을 소유하며 onValueChange가 값을 원자적으로 교체한다. period는1/3/6/12/custom이다. preset은 클릭 시점의 로컬 오늘을 종료일로 사용하고 달력 월 단위로 시작일을 구하며 월말·윤년을 보정한다. referenceDate로 명시적 기준일을 전달할 수 있다. custom 클릭은 날짜를 유지하고, 텍스트/네이티브 date 입력 편집은 날짜와custom을 함께 전달한다. 외부 교체 데이터는 현재 props에서 읽으며 effect로 편집값을 동기화하지 않는다.

onSearch는 period/start/end 전체를 전달하며 선택만으로 조회하지 않는다. Promise 완료까지 입력/기간/조회 버튼을 막고 ref 잠금으로 같은 요청의 중복 실행을 방지한다. 실패하면 값을 유지하고 오류 및 재시도를 제공한다. 실제 요청·날짜 유효성 검증·목록/total/next 상태·응답 순서 관리는 연결 owner가 담당한다. 현재 OrdersPage와 InquiryOrderLookup의 onSearch는 미연결이며 목록은 fixture다. 공용화가 실제 API/필터링 구현을 의미하지 않는다. 두 소유자와 공용 컴포넌트의 [ 개발팀 바인딩 ] 주석에 이 경계를 기록한다. 모달의 기존 선택·더보기·닫기/확인 동작은 유지한다.

검증: 주문 없음과 모달 custom에서 PC1440/MO844/375의 모든 preset 날짜 갱신·직접 편집custom 전환·상시 입력을 확인했다. 기준일2026-11-18의1/3/6/12개월 결과가2026-10-18/08-18/05-18/2025-11-18이었다. 조회/날짜 수직 중심차0px, 가로 넘침 없음과 캡처를 확인했다. 기본 주문·취소 빈 목록·모달 기본/빈 목록을 PC/MO에서 추가 확인했고 모달 열린 채 resize와 입력 Tab 초점도 확인했다. 임시 검증 화면에서2032년 윤년·외부 값 교체·pending 입력 잠금·중복 차단·실패 후 입력 보존·재시도 성공·전체 payload·기본/undefined/inline/stacked를 검증하고 검증용 route 파일은 제거했다. 네이티브 date 변경은 입력/변경 이벤트로 검증했으며 OS 달력 팝업 조작을 확인했다고 기록하지 않는다. date-range 단위 검사는 월말·윤년·해 경계·4개 preset을 포함한다.

출처: 사용자 요청/스크린샷·브라우저 주석과 src/components/common/molecules/DateRangeSearch.tsx·dateRange.ts, OrdersPage/OrdersContent/OrdersList/OrdersStatus, InquiryOrderLookup, ModalDialog.recipe.tsx 및 tests/date-range.test.mjs 작업 트리. 기존 경로·플랫폼 owner·표시 목록 계약을 유지했다. hoka-markup-handoff와 React 검토로 state owner·wrapper 제거·Panda·기본값·콜백 경계를 확인했다. 기록: Codex, 2026-11-18.

## 취소/반품 빈 목록 PC 표 헤더 (2026-11-18)

현재 [HOKA 화면 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 취소/반품 상품 없음 화면에 따라 ClaimHistoryList는 PC 빈 목록에서도 상품정보·주문일자·수량·금액·처리상태 헤더를 표시한다. 844px 영역의 컬럼은344/120/120/140/120px이며 헤더 높이67px·상단2px/하단1px 검정선과 Pretendard20px·700·행간24px·자간-0.02em·#000을 사용한다. 상품이 있는 PC 목록도 같은5개 컬럼을 사용하고 수량은 전달받은 line.quantity를 그대로 표시한다. 모바일 목록과 빈 안내에는 PC 헤더를 추가하지 않는다.

EmptyState의 claimHistory layout은 PC 높이267px·중앙 배치·하단 #E9EAEB 1px, 안내16px·400·행간24px·#4D4D4D로 맞췄다. 모바일은 기존 padding96px·본문14px·행간18.2px와 무테두리를 유지한다. 주문 없음의 별도 모바일21px 지정과 혼동하지 않는다. heading형 제목 규칙은 본문형 안내에 적용하지 않았다.

실제 검증: PC1920/1440의 빈/유상품 취소 목록에서5개 헤더,344/120/120/140/120px 컬럼·높이67px·20/700/24px·검정색·빈 영역267px·16/24px·하단선을 실측하고 캡처했다. MO375의 빈/유상품 목록은 헤더 없이 기존 표현을 유지하며 날짜/조회는 상시 보이고 수직 중심차0px와 가로 넘침 없음이다. 문의 모달 기본 화면도 PC1920/1440·MO375에서 입력 상시 표시와 버튼 중심차0px를 확인했다. 출처: 사용자 요청·현재 시안의 구조/수치, OrdersList.tsx와 EmptyState.recipe.tsx 작업 트리. 마지막 hoka-markup-handoff 검수에서 기존 컴포넌트/상태 소유자·Panda·PC/MO·바인딩 경계를 확인했다. 기록: Codex, 2026-11-18.

최종 검증 추가(2026-11-18): 취소/반품 변경까지 포함한 전체 Next 빌드가163개 정적 페이지 생성으로 통과했다. 대상 ESLint·Prettier·TypeScript·Panda·기존/추가 검사3개와 작업 트리 OKF 누락 없음, diff 공백 검사를 확인했다. 기존 staged index의 변경 전후 해시는 동일하며 이번 변경을 스테이징·커밋하지 않았다.

- 회원정보 확인의 공통 표시 순서를 아이디·이름·성별·생년월일·휴대폰·주소·이메일로 맞췄다. 성별 예시는 남성이며 퍼블 가이드에도 반영했다.

- 회원정보 수정 화면의 성별·휴대폰 표시, 비밀번호 버튼 위치와 모바일·PC 간격 및 구분선을 시안에 맞췄다.

- 회원정보 수정의 데스크탑 정보 항목마다 black.20 구분선을 표시하고 모바일에서는 숨긴다.

- 회원정보 수정의 비밀번호 설정 아래 구분선을 다른 정보 항목과 같은 black.20으로 맞췄다.

- 회원정보 수정에서 비밀번호 설정 완료 표시를 버튼 아래에 배치하고 완료 미리보기에서 확인할 수 있다. 실제 저장 성공 여부는 연동 상태가 전달한다.

- 배송지 편집의 우편번호 입력란은 기본 비활성이며 주소 찾기 버튼으로 주소 검색을 연다.

- 배송지 추가·수정의 기본 주소 입력란은 우편번호와 같이 비활성으로 표시한다.

- 관심상품 고정 예시는 신발과 EveryRun 의류를 번갈아 표시하며 연결된 상품 데이터는 그대로 사용한다.

- 관심상품 의류 예시는 공통 ProductThumbnail의 상품목록 비율을 사용하며 신발과 연결 상품의 기본 비율은 유지한다.

- 관심상품 카드에는 색상 캐러셀을 표시한다. 장바구니 담기 버튼은 후속 요청으로 제거했다. [현재 관심상품 카드 설정](#관심상품-카드-색상-개수-표시-2026-11-26).

- 배송지 관리에서 기본 배송지 외 항목에도 PC와 모바일 모두 일반 배송지 배지를 표시한다.

- ProductCard의 thumbnailVariant 타입을 실제 카드 props에 선언해 의류 이미지 비율 지정 오류를 수정했다.

- 관심상품·최근 본 상품·재입고 알림이 공유하는 MyPageProductHistory를 마이페이지 공통 _components로 옮겼다.

- 마이페이지 공통 프레임을 app/mypage/_components로, 메뉴 데이터는 app/mypage로 옮기고 사용처를 연결했다.

- 관심상품 모바일 제목 위 간격은 24px, 제목과 목록 사이는 32px로 맞췄다.

- 관심상품과 최근 본 상품의 데스크탑 제목 아래 구분선을 제거했다.

- 관심상품과 최근 본 상품 데스크탑 제목과 목록 사이 간격을 40px로 맞췄다.

- 최근 본 상품은 채워진 하트와 빈 하트가 함께 보이며 연결 데이터의 liked 값을 사용한다.

- 최근 본 상품 모바일 목록의 제목 위 24px과 제목 아래 32px을 관심상품과 통일했다.

- 관심상품과 최근 본 상품의 모바일 제목 여백을 공통으로 지정하고 최근 본 상품 빈 화면 예외는 유지한다.

- 관심상품·최근 본 상품·재입고 알림 제목은 공통 ContentHeader와 동일한 목록 간격을 사용한다. 재입고 목록 구분선은 목록에서 표시한다.

- 재입고 알림 목록과 하단 안내 사이 간격을 16px로 지정했다.

- 재입고 목록 안내 문구의 중복 렌더링과 실행되지 않는 빈 목록 조건을 제거했다.

- 상품내역의 미사용 빈 상태 분기와 중복 안내 문구를 정리하고 그리드의 실제 화면 유형과 상품 조회를 단순화했다.

- 상품내역 미리보기는 고정 상품 데이터를 직접 사용하고 빈 화면 옵션과 하트·팝업 표시 상태를 유지한다. 요청 및 저장은 연결되지 않았다.

- 상품내역의 모바일 제목 숨김 조건을 여백과 제목 표시에서 공유하고 목록의 좌우 확장 조건을 단순화했다. 기존 여백 값과 최근 본 상품 빈 화면 보정은 유지한다.

- 관심상품·최근 본 상품·재입고 알림 빈 화면은 PC와 모바일에서 제목을 표시한다. 제목 아래 패딩은 PC 40px, 모바일 32px이다. 모바일에서 제목이 다시 표시되어 이전 최근 본 상품 빈 화면의 음수 마진은 제거했다. 세 상품내역 빈 화면의 제목과 빈 안내 사이에 구분선을 표시하지 않는다.

## 추가 마이페이지 변경 병합 (2026-11-18)

origin/pub-psh-1015의 추가 커밋 a075b78d·b4b33434를 병합했다. MyPageFrame·MyPageProductHistory·메뉴 데이터의 마이페이지 소유 경로 이동과 회원정보·배송지·상품내역 정리를 반영하고, 현재 브랜치의 메인 주문 요약 제거 및 EmptyState layout 계약을 유지했다. 삭제된 주문 fixture import를 복원하지 않았으며 상품내역 안내는 상대 브랜치의 정리된 current.note를 사용한다. 소스 그래프는 생성기로 갱신했다. 출처: 두 브랜치와 해당 병합 소스. TypeScript 및 충돌 대상 ESLint 통과; 브라우저 시각 검증 미실시.

병합 보완: 최근 본 상품의 PC 빈 안내에서 기존 두 줄 표시를 유지했다. 상품내역의 새 소유 경로·정리된 표시 데이터와 함께 적용한다. 해당 파일 ESLint 통과.

## 공통 더보기 표시 규칙 (2026-11-18)

사용자 요청으로 콜백 미연결만을 이유로 한 더보기 disabled를 러닝세션 신청내역·리뷰·쿠폰·공지·FAQ·상품문의·주문상품 조회·배송지의 8개 호출부에서 제거했다. 실제 pending/명시적 사용 불가 disabled는 보존한다. Button.loadMore의 별도 숫자 Typography는 weight=inherit를 사용한다. 기존 counter 모드의 inherit와 인라인 부모 상속은 유지한다. 미연결 fixture는 표시만 제공하며 조회를 구현하지 않았다. 강제 규칙은 AGENTS.md에 기록했다. 출처: 사용자 브라우저 검토·현재 Button과 호출부.

## 공지사항 빈 안내 plain 전환 (2026-11-18)

사용자 검토에 따라 공지사항 빈 안내를 minimal에서 plain·notices layout으로 전환했다. recipe의 notices가 본문 PC16px/MO14px·normal·subtle 색상과 기존 최소높이180px·상단42px을 소유한다. 공통 heading형 제목22/20px 규칙과 구분되는 본문형 안내다. 목록·pending/error 조건과 기본 EmptyState variant는 유지한다. 출처: 사용자 브라우저 검토, NoticesList.tsx와 EmptyState.recipe.tsx.

## 테이블형 plain 빈 안내 공통 크기 (2026-11-18)

사용자 확정 규칙: PC 영역 min-height220px, 모바일 height/min-height120px, 문구 max-width320px과 가로·세로 중앙 정렬. 모바일 좌우12px을 유지하고 좁은 영역에서 텍스트 너비는 축소한다. 공통 recipe의 plain + table/notices/claimHistory/orderSummary 조합에 적용하며 generic table layout을 본문형으로 제공한다. 기존 테두리는 유지하고 과거 고정 높이·padding보다 이번 규칙을 우선한다. heading형 페이지·검색 plain 및 명시적 standard는 변경하지 않는다. AGENTS.md에 고정 규칙을 기록했다. 출처: 사용자 PC/MO 이미지와 요청·현재 EmptyState.recipe.tsx.

검증: 공지사항 PC1440에서 영역220px·문구320px, 모바일375에서 영역120px·문구304px/최대320px, 양쪽 center 정렬을 실측했다. lint·TypeScript·관련 테스트2개 통과. 최초 탐색은 load timeout이었으나 같은 페이지에서 로드 완료 후 확인했다. 기존 스테이지는 유지했다.

## 공지사항 모바일 상단선 제거 (2026-11-18)

사용자 검토에 따라 NoticesList 목록 루트의 모바일 border-top을 0으로 변경했다. PC2px 상단선과 테이블형 빈 안내220/120px 공통 크기는 유지한다. 빈/유상품 목록이 같은 루트를 사용한다. 출처: 사용자 모바일 브라우저 주석과 NoticesList.tsx.

## 공지사항 모바일 빈 안내 상하선 (2026-11-18)

사용자 최신 검토에 따라 notices layout의 빈 안내 영역 자체에 모바일 border-top/bottom 각각1px solid #E9EAEB를 적용한다. 앞선 목록 루트 모바일 상단선 제거는 유지하고 중복선을 만들지 않는다. PC와 공통 빈 영역 높이220/120px·문구 최대320px은 유지한다. 출처: 사용자 모바일 주석과 EmptyState.recipe.tsx.

## 공지사항 모바일 빈 안내 높이200px 예외 (2026-11-18)

최신 사용자 결정으로 plain·notices의 모바일 height/min-height를200px로 변경했다. 공통 테이블형 모바일120px의 화면별 예외이며 과거 공지사항120px 기록보다 우선한다. PC최소220px·문구최대320px·모바일 상하 #E9EAEB 1px 선은 유지한다. 공통 table compound 뒤의 notices compound에서 관리하며 AGENTS에도 예외를 기록했다. 출처: 사용자 모바일 주석·현재 recipe.

## 공통 목록 머리글 스타일 (2026-11-18)

`src/components/common/atoms/Table.recipe.tsx`의 `tableHeaderRecipe`를 각 화면의 기존 Grid/HStack `className`에 연결한다. 디자인 출처는 [HOKA 화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이며 리뷰 머리글에서 상단2px/하단1px·검정·세로20px·Pretendard700/20px/120%를 구조화된 데이터로 확인했다. 기본 `standard`는 상단2px/하단1px·세로20px, `notice`만 세로16px·아래8px이다. 생략과 명시적 undefined는 standard와 같다. 기존 구현의 선 굵기·목록 유무 차이를 별도 디자인 variant로 유지하지 않는다. 공지사항의 실제 목록 행에는 머리글 recipe를 적용하지 않는다.

적용 소유자는 CheckoutSummary, OrdersList(주문/취소반품), OrderDetails(주문/클레임 상세와 취소반품 내역), ReviewsContent, MyPageProductHistory(재입고), NoticesList다. 셀 정렬·공지 제목/날짜 여백도 같은 파일의 `tableHeaderCellRecipe`로 관리한다. 열 너비·문구·Typography 선택과 모바일 표시 조건·데이터/콜백은 기존 화면 소유자에 둔다. UI 스타일 정리로 서비스 계약은 변경하지 않는다.

전체 authored TSX에서 실제 thead, 표 머리글 문구, Grid 열 구성과 경계선을 검색했다. 추가로 발견한 배송조회 모달 표는 14px/400·세로16px(모바일12px)으로 다르고, 사이즈 가이드와 상품 상세의 사이즈 표는 배경·셀 테두리형 DataTable 계열이라 통합하지 않는다. IA/디자인 가이드 내부 표와 제목/합계 영역도 별도다. 추가 동일 디자인의 production 목록 머리글은 소스 조사에서 발견하지 못했다. 전체 Figma 파일의 모든 화면을 대조한 결과는 아니다.

검증: 최종 TypeScript·변경 파일 ESLint·Panda 생성·diff 공백 검사 통과. PC1440 주문 머리글은 높이67px/상단2px/세로20px, 공지 머리글은 세로16px을 계산 스타일로 확인했고 PC 주문·MO375 주문 캡처를 확인했다. 모바일 머리글 숨김을 확인했다. 전체 lint는 변경하지 않은 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef 8건으로 실패했다. 상세/리뷰 모든 상태의 브라우저 대조와 프로덕션 빌드는 미실시다.

## 마이페이지 기준 높이 정렬 (2026-11-18)

ContentLayout의 sticky 머리글에서 Breadcrumb이 있는 경우 중복 상단24px을 제거해 상품 목록의 경로 위치를 마이페이지와 맞췄다. Breadcrumb이 없는 sticky 머리글의 기존24px과 모바일 배치는 유지한다.

검증: 로컬 브라우저 PC1440에서 마이페이지·여성 상품 목록 nav 상단162px 일치, 모바일375에서 메뉴 제목5개 동일 높이 확인. 대상 ESLint·TypeScript·Panda 생성·diff 검사 통과. 출처: 사용자 첨부와 위 작업 트리, codex/gpt-6 기록.

## 목록 머리글 border-color 재검수 (2026-11-18)

제공된 화면 모음의 구조화된 stroke 값과 두께를 다시 읽었다. 아래 머리글은 모두 상단2px·하단1px·색상 `#000000`이다. 링크는 위 공통 목록 머리글 디자인 출처와 같다.

| 화면/상태                       | 머리글 선 색상 | 여백 variant |
| ------------------------------- | -------------- | ------------ |
| 작성한 리뷰, 재입고 알림        | #000000        | standard     |
| 주문/결제 상품 목록             | #000000        | standard     |
| 주문/배송 조회, 빈 목록         | #000000        | standard     |
| 주문 상세, 취소 상세, 반품 상세 | #000000        | standard     |
| 주문 상세 내부 취소·반품 내역   | #000000        | standard     |
| 취소/반품 내역, 빈 목록         | #000000        | standard     |
| 공지사항 목록                   | #000000        | notice       |

`#E9EAEB`는 같은 시안의 상품 본문 행·취소반품 내역 본문/표 끝·빈 영역 하단에서 확인되며 머리글 stroke와 다르다. 이 판단은 머리글 stroke에 한정한다. 표/목록 본문 하단선에는 아래 재검수에서 확인한 PC·모바일 차이가 있으며 tableBorderRecipe로 관리한다. `standard`/`notice`는 여백 차이만 표현하며 검정 선을 공유한다. 회색으로 보이는 축소 캡처나 기존 코드만으로 새 디자인 case를 만들지 않는다. 구현 스타일은 변경하지 않고 recipe 설명과 검수 근거만 보완했다. 이번 검수는 디자인 데이터 확인과 대상 ESLint·diff 검사이며 브라우저 검증은 다시 수행하지 않았다.

## 표/목록 하단선의 PC·모바일 색상 (2026-11-18)

앞선 머리글 검수는 표 전체 하단선을 포함하지 않았다. 같은 [HOKA 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 주문 그룹·모바일 주문 카드, 취소반품 PC 목록 행·모바일 상품 영역을 직접 다시 읽어 플랫폼별1px 하단선을 확인했다. `Table.recipe.tsx`의 `tableBorderRecipe({ borderColor })`로 본문 하단선을 관리한다. 머리글의 `tableHeaderRecipe`와 역할이 다르다.

| borderColor    | PC      | 모바일  | 연결 소유자                              |
| -------------- | ------- | ------- | ---------------------------------------- |
| subtle (기본)  | #E9EAEB | #E9EAEB | 재입고 상품 행, 리뷰 행                  |
| strong         | #000000 | #000000 | 주문 식별 정보 머리글                    |
| strongToSubtle | #000000 | #E9EAEB | 주문 상품 그룹, 취소/반품 상세 상품 영역 |
| subtleToStrong | #E9EAEB | #000000 | 취소/반품 내역 목록 항목                 |

recipe의 생략·명시적 undefined는 defaultVariants의 subtle을 사용한다. 플랫폼별 색상은 기존 `_mobile` 조건에 위임하고 화면의 데이터·콜백·DOM 분기·간격·열 구성은 유지한다. 모바일에 선 자체가 없는 별도 영역을 임의로 선이 있는 case로 바꾸지 않는다. EmptyState의 공지사항 모바일200px/상하1px #E9EAEB 확정 규칙도 유지한다. 빈 영역은 EmptyState recipe가 소유하며 이번 본문선 recipe로 중복선을 추가하지 않는다.

실제 검증: PC1440/MO375에서 주문 목록 각5개, 취소반품 목록 각4개, 재입고 각2개, 리뷰 각10개, 반품 상세 각1개의 해당 하단선 computed color를 확인했다. 주문·반품 상세는 검정→회색, 취소반품 내역은 회색→검정, 재입고·리뷰는 양쪽 회색이다. 취소반품 PC/MO 캡처를 확인했다. TypeScript·대상 ESLint·Panda 생성·diff 검사 통과. 생략된 기본 subtle은 재입고·리뷰에서 확인했으며 명시적 undefined와 모든 preview 상태를 브라우저로 별도 검사하지는 않았다. 서비스 계약 변경과 프로덕션 빌드는 없음.

## DataList 공통 스타일 통합 (2026-11-18)

앞선 Table.recipe 관련 항목은 작업 이력이다. 현재 소유자는 `src/components/common/atoms/DataList.recipe.tsx`이며 Table.recipe 및 이전 export/import는 제거했다. 새로운 React 래퍼나 DataGrid는 추가하지 않았다. 기존 HTML, Grid/Stack, 데이터·폼·상태·콜백·서비스 경계는 유지한다.

- `dataListRecipe`는 root/header/linkedList/cell 슬롯이다. list는 root에 합쳤다. 사용하지 않는 row 슬롯은 제거했다. 시작선은 기존 목록 root로 옮기며 머리글 없는 합계·상세·모달은 `dataListBoundaryRecipe`를 사용한다. 제목 뒤에 표가 오는 경우 제목 위로 시작선을 옮기지 않고 기존 머리글 소유자에 boundary를 함께 연결한다.
- density 기본값 standard는 머리글 세로20px, compact는16px이다. 공지사항의 아래8px은 기존 호출부에 유지한다.
- 경계선 옵션은 top/mobileTop/bottom이며 생략·undefined·unchanged는 해당 선을 추가하지 않는다. top strong은2px #000000, emphasis는 기존 token border.strong의 #111이다. thinStrong/ thinSubtle은1px 검정/회색이다. bottom은 검정·#E9EAEB·black.40·기존 border.default(#D8D8D8)와 두 PC/MO 전환 조합을 보존한다. 값 통일을 이유로 #111/#D8D8D8을 #000000/#E9EAEB로 바꾸지 않는다.
- rowBorder 기본값 subtle, mobileTop 기본값 unchanged다. 항목 경계선과 전체 목록 경계선을 중복으로 추가하지 않는다. EmptyState의 본문형/heading형 확정 규칙·공지 모바일200px과 선 소유권은 유지한다.

### 공통 목록 머리글 숨김 (2026-11-26)

`dataListRecipe`의 `headerVisibility` 기본값은 `visuallyHidden`이다. `header` 슬롯은 시각적 공간을 차지하지 않으며 기존 DOM과 접근성 노출 규칙을 유지한다. 화면에 머리글을 표시하는 호출부는 `visible`을 명시한다. 주문/배송 조회는 공통 헤더 슬롯을 사용하며 PC 시작선은 11월 30일 검수에서 제거했다.

재입고 알림 목록은 표·행·열 머리글·셀 역할을 연결한다. 모바일에서 상품정보 아래에 표시하는 신청일은 시각용이며, 보조 기술은 같은 행의 신청일 셀을 읽는다.

출처는 사용자 브라우저 코멘트와 `src/components/common/atoms/DataList.recipe.tsx`, `src/app/mypage/_components/MyPageProductHistory.tsx`, `src/app/mypage/orders/_components/OrdersList.tsx` 작업 트리다. Chromium에서 재입고 PC 1255px·모바일 390px의 접근성 트리에 열 제목 3개와 본문 셀 6개가 노출되는 것을 확인했다. PC 주문/배송 조회와 공지사항의 시각적 숨김, 주문 목록의 접근성 텍스트와 상단 2px 선, 재입고 빈 화면도 확인했다.

주문·취소·반품 상세는 `src/app/mypage/orders/_components/OrderDetails.tsx`에서 PC 상품 그룹과 취소·반품 이력의 열 머리글을 공통 `header` 슬롯에 연결한다. 각 상품 표에는 이름과 표·행·열 머리글·셀 역할을 지정한다. 모바일은 상품 카드로 표시한다.

Chromium에서 상세 3개 경로의 PC 1255px 머리글 숨김, 접근성 트리의 열 제목과 본문 셀 개수, 모바일 390px 상품 카드와 가로 넘침 여부를 확인했다. TypeScript와 변경 소스 ESLint·Prettier를 통과했다.

### 목록 영역 회색 시작선 (2026-11-26)

`DataList`의 `thickSubtle`은 PC·모바일 2px, `thickToThinSubtle`은 PC 2px·모바일 1px의 `#E9EAEB` 시작선이다. 공통 경계선과 목록 레시피에서 같은 값을 사용한다. 사용자 응답 주석에 지정된 목록에는 기존 두께에 맞는 옵션을 사용하며, 기존 시작선 기본값과 머리글 숨김 옵션은 유지한다. 상품 선택과 배송 추적은 해당 `itemLayout`의 구분선 색상을 바꾼다.

출처는 사용자 응답 주석, `DataList.recipe.tsx`, `ModalDialog.recipe.tsx`와 지정 화면의 작업 트리다. Chromium PC 1255px에서 대상 목록과 팝업의 검정선 제거를 재검사했다. 모바일 390px 취소·반품 목록의 행 구분선 4개는 모두 1px `#E9EAEB`였으며, 공통 레시피의 모바일 두께와 머리글 숨김도 확인했다. TypeScript와 변경 소스 ESLint·Prettier를 통과했다. [대상 화면](routing.md#목록정보-영역-시작선-색상-2026-11-26).

### 머리글 typography case

머리글의 Typography 선언14곳을 같은 HTML span으로 바꿨다. 본문 Typography·폰트 크기·굵기·색상에는 이 변경을 적용하지 않는다. headerTypography는 cell 슬롯만 변경한다. 기본값 unchanged는 글자 스타일을 추가하지 않는다.

| case            | PC                | 모바일            | 책임                                  |
| --------------- | ----------------- | ----------------- | ------------------------------------- |
| heading         | 20px/700          | 16px/600          | 결제·재입고·작성 리뷰 머리글          |
| headingBold     | 20px/700          | 16px/700          | 기존 명시적 bold 주문/취소반품 머리글 |
| bodySemibold    | 16px/600          | 16px/600          | 기존 주문/클레임 상세 머리글          |
| compactSemibold | 16px/600          | 16px/600          | 공지 머리글                           |
| tracking        | 표의14px 상속/400 | 표의12px 상속/400 | 배송조회 th                           |

Korean 글꼴·자간·행간과 translateY(1px)는 기존 Typography의 해당 case를 보존했다. tracking은 기존 상속 계약을 유지하며 transform을 추가하지 않는다. 색상은 기존 inherit 또는 명시적 검정을 유지한다. bodySemibold의 body 행간과 heading 계열의 koreanHeading 행간을 합치지 않는다. 본문 글자는 기존 Typography가 계속 소유한다.

### 가로 간격

columnGap은 크기 척도 대신 실제 PC/MO 조합을 소유하는 case로 관리한다. 이전 xs~xl·mobileColumnGap API는 아래 두 실제 사용 case로 교체했다.

| columnGap case   | PC            | 모바일        | 적용                            |
| ---------------- | ------------- | ------------- | ------------------------------- |
| unchanged (기본) | 추가하지 않음 | 추가하지 않음 | 기존 간격 유지                  |
| productControls  | 16px          | 8px           | 장바구니 상품·수량·가격·액션 열 |
| addressActions   | 24px          | 24px          | 배송지 정보·관리 액션 열        |

생략/명시적 undefined는 unchanged와 같다. 각 case 안의 `_mobile`이 모바일값을 소유한다. 별도 mobileColumnGap과 호출부의 모바일 가로간격 override를 제거했다. row 슬롯에만 적용하고 rowGap·글자·구분선 값은 바꾸지 않는다. 새로운 디자인 조합은 실제 사용값을 확인해 의미 있는 case로 추가하며 기존 값을 다른 case에 맞추지 않는다.

### 배송지와 적용 범위

[배송지 모달 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 embedded 목록에는 명시적으로 요청된 시작선2px·목록상단24px·항목하단24px을 적용했다. 항목 사이24px·바깥 그룹32px과 기존 항목 내부 가로24px은 보존했다. 일반 마이페이지 목록은 이미 제목이 시작선을 소유하므로 중복선을 추가하지 않는다. 이 명시된 시안 보완 외에 기존 디자인값을 정규화하지 않는다.

상단2px 시작선의 실제 사용처를 검사해 상품 상세 안내/A/S 절차/옵션합계, 결제합계, FAQ, 공지상세, 배송추적 th와 구분선 폼 모달도 boundary로 연결했다. AccountDataList/DataRows는 production 참조가 없어 그대로 두고 적용 페이지 수에 넣지 않는다. 포커스·선택 테두리·탭선·개별 폼 제목 하단선은 대상이 아니다. 변경한 서비스 계약은 없다.

### 검증

- 변경 전후 13개 경로의 PC1440/MO375 총26개 화면에서 대표 leaf/경계 요소의 font-size·font-weight·color·column-gap·row-gap을 수집했다. 초기 capture에서 비어 있는 아이콘 span과 배송지 버튼의 플랫폼 전환 시점 색상 차이가 있었고, 폰트/플랫폼 반영 후 다시 확인했다. 정착된 머리글10개 화면의 고유 텍스트 비교에서는 font-size·font-weight·color·column-gap 차이가 없었다. 전 요소의 픽셀 일치를 주장하지 않는다.
- 주문 상세·작성 리뷰·배송추적을 PC/MO에서 추가 확인했다. 배송지 PC/MO 항목4개의 columnGap24px/rowGap24px/paddingBottom24px/하단1px #E9EAEB를 계산 스타일로 확인하고 두 캡처를 확인했다. 배송지 수정 열기와 입력값 유지도 확인했다.
- 생략/undefined/기본 옵션과 모든 유지 variant, PC/MO xs~xl raw 값, rowGap 비추가를 임시 런타임 검사로 확인했다. TypeScript·대상 ESLint/Prettier·Panda·소스 그래프 생성·프로덕션 빌드(163 정적 페이지) 통과. 전체 lint는 기존 tests/wh-file-summary.test.mjs의 URL/Request/Response no-undef8건으로 실패했다.
- 아래 링크는 직접 진입할 수 있는 연결 범위다. 빈 상태 등에서는 해당 영역이 숨겨질 수 있으며 동적 상품은 실제 fixture URL로 대표한다. 장바구니 빈 화면·주문완료는 이 영역을 렌더링하지 않아 제외했다. 모든 링크의 PC/MO 시각 검증을 수행한 것은 아니다.

최종 링크 접근 검사: 아래55개 URL은 최종 HTTP200을 확인했다. 일부 품절 상품 상태는 최초 조회500 후 코드 변경 없이3회 재확인에서 모두200이었다. 최초500의 원인은 확정하지 않았으며 스타일 수정으로 해결했다고 주장하지 않는다. `okf:check`는 현재 staged 변경이 없는 상태에서 실행했으므로 소스/OKF 동시 스테이징 검증을 대신하지 않는다.

### DataList 적용 화면과 링크

| 화면명                          | 링크                                                                                                      |
| ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 장바구니                        | [/cart](http://localhost:3000/cart)                                                                       |
| 장바구니 · 수량 제한            | [/cart/preview-limit](http://localhost:3000/cart/preview-limit)                                           |
| 장바구니 · 신발 옵션 변경       | [/cart/preview-options](http://localhost:3000/cart/preview-options)                                       |
| 장바구니 · 의류 옵션 변경       | [/cart/preview-options-apparel](http://localhost:3000/cart/preview-options-apparel)                       |
| 장바구니 · 의류 옵션 변경됨     | [/cart/preview-options-apparel-changed](http://localhost:3000/cart/preview-options-apparel-changed)       |
| 주문/결제                       | [/checkout](http://localhost:3000/checkout)                                                               |
| 주문/결제 · 입력·동의 오류      | [/checkout/preview-error](http://localhost:3000/checkout/preview-error)                                   |
| 주문/결제 · 기본 배송지 없음    | [/checkout/preview-shipping](http://localhost:3000/checkout/preview-shipping)                             |
| 주문/결제 · 배송 요청 직접입력  | [/checkout/preview-delivery-request](http://localhost:3000/checkout/preview-delivery-request)             |
| 주문/결제 · 쿠폰 조회           | [/checkout/preview-coupons](http://localhost:3000/checkout/preview-coupons)                               |
| 주문/결제 · 배송지 목록 모달    | [/checkout/preview-address-change](http://localhost:3000/checkout/preview-address-change)                 |
| 주문/결제 · 배송지 수정 모달    | [/checkout/preview-address-edit](http://localhost:3000/checkout/preview-address-edit)                     |
| 주문/결제 · 배송지 추가 모달    | [/checkout/preview-address-new](http://localhost:3000/checkout/preview-address-new)                       |
| 주문/배송 조회                  | [/mypage/orders](http://localhost:3000/mypage/orders)                                                     |
| 주문/배송 조회 · 빈 목록        | [/mypage/orders/preview-empty](http://localhost:3000/mypage/orders/preview-empty)                         |
| 주문/배송 조회 · 주문 상세      | [/mypage/orders/preview-detail](http://localhost:3000/mypage/orders/preview-detail)                       |
| 주문/배송 조회 · 취소 상세      | [/mypage/orders/preview-cancel-detail](http://localhost:3000/mypage/orders/preview-cancel-detail)         |
| 주문/배송 조회 · 반품 상세      | [/mypage/orders/preview-return-detail](http://localhost:3000/mypage/orders/preview-return-detail)         |
| 주문/배송 조회 · 주문 취소 신청 | [/mypage/orders/preview-cancel-request](http://localhost:3000/mypage/orders/preview-cancel-request)       |
| 주문/배송 조회 · 반품 신청      | [/mypage/orders/preview-return-request](http://localhost:3000/mypage/orders/preview-return-request)       |
| 주문/배송 조회 · 배송 조회 모달 | [/mypage/orders/preview-tracking](http://localhost:3000/mypage/orders/preview-tracking)                   |
| 주문/배송 조회 · 구매 확정 확인 | [/mypage/orders/preview-purchase-confirm](http://localhost:3000/mypage/orders/preview-purchase-confirm)   |
| 주문/배송 조회 · 주문 삭제 확인 | [/mypage/orders/preview-delete-confirm](http://localhost:3000/mypage/orders/preview-delete-confirm)       |
| 취소/반품 내역                  | [/mypage/returns](http://localhost:3000/mypage/returns)                                                   |
| 취소/반품 내역 · 빈 목록        | [/mypage/returns/preview-empty](http://localhost:3000/mypage/returns/preview-empty)                       |
| 상품리뷰                        | [/mypage/reviews](http://localhost:3000/mypage/reviews)                                                   |
| 상품리뷰 · 작성 가능            | [/mypage/reviews/preview-ready](http://localhost:3000/mypage/reviews/preview-ready)                       |
| 상품리뷰 · 작성한 리뷰          | [/mypage/reviews/preview-written](http://localhost:3000/mypage/reviews/preview-written)                   |
| 상품리뷰 · 작성 가능 빈 목록    | [/mypage/reviews/preview-empty](http://localhost:3000/mypage/reviews/preview-empty)                       |
| 상품리뷰 · 작성한 리뷰 빈 목록  | [/mypage/reviews/preview-written-empty](http://localhost:3000/mypage/reviews/preview-written-empty)       |
| 상품리뷰 · 작성 모달            | [/mypage/reviews/preview-new](http://localhost:3000/mypage/reviews/preview-new)                           |
| 상품리뷰 · 수정 모달            | [/mypage/reviews/preview-edit](http://localhost:3000/mypage/reviews/preview-edit)                         |
| 상품리뷰 · 입력 오류            | [/mypage/reviews/preview-error](http://localhost:3000/mypage/reviews/preview-error)                       |
| 재입고 알림                     | [/mypage/restock-alerts](http://localhost:3000/mypage/restock-alerts)                                     |
| 재입고 알림 · 빈 목록           | [/mypage/restock-alerts/preview-empty](http://localhost:3000/mypage/restock-alerts/preview-empty)         |
| 배송지 관리                     | [/mypage/addresses](http://localhost:3000/mypage/addresses)                                               |
| 배송지 관리 · 삭제 확인         | [/mypage/addresses/preview-delete](http://localhost:3000/mypage/addresses/preview-delete)                 |
| 배송지 관리 · 빈 목록           | [/mypage/addresses/preview-empty](http://localhost:3000/mypage/addresses/preview-empty)                   |
| 상품 상세 · 신발                | [/products/shoe-1](http://localhost:3000/products/shoe-1)                                                 |
| 상품 상세 · 의류                | [/products/pdp-preview/apparel](http://localhost:3000/products/pdp-preview/apparel)                       |
| 상품 상세 · 상품문의 펼침       | [/products/pdp-preview/inquiries-expanded](http://localhost:3000/products/pdp-preview/inquiries-expanded) |
| 상품 상세 · 할인가              | [/products/pdp-preview/sale](http://localhost:3000/products/pdp-preview/sale)                             |
| 상품 상세 · 일부 품절           | [/products/pdp-preview/partial-stock](http://localhost:3000/products/pdp-preview/partial-stock)           |
| 상품 상세 · 전체 품절           | [/products/pdp-preview/sold-out](http://localhost:3000/products/pdp-preview/sold-out)                     |
| 상품 상세 · 옵션 선택           | [/products/pdp-preview/options-selected](http://localhost:3000/products/pdp-preview/options-selected)     |
| 상품 상세 · 옵션 최대 높이      | [/products/pdp-preview/options-scroll](http://localhost:3000/products/pdp-preview/options-scroll)         |
| 상품 상세 · 상품문의 없음       | [/products/preview-empty-inquiries](http://localhost:3000/products/preview-empty-inquiries)               |
| 상품 상세 · 사이즈 미선택       | [/products/preview-options-required](http://localhost:3000/products/preview-options-required)             |
| 상품 상세 · 재입고 알림         | [/products/preview-restock](http://localhost:3000/products/preview-restock)                               |
| FAQ                             | [/support/faq](http://localhost:3000/support/faq)                                                         |
| FAQ · 답변 펼침                 | [/support/faq/preview-expanded](http://localhost:3000/support/faq/preview-expanded)                       |
| FAQ · 검색 결과 없음            | [/support/faq/preview-no-results](http://localhost:3000/support/faq/preview-no-results)                   |
| 공지사항                        | [/support/notices](http://localhost:3000/support/notices)                                                 |
| 공지사항 · 빈 목록              | [/support/notices/preview-empty](http://localhost:3000/support/notices/preview-empty)                     |
| 공지사항 · 공지 상세            | [/support/notices/1](http://localhost:3000/support/notices/1)                                             |

## 장바구니 상품 목록 DataList 누락 보완 (2026-11-18)

이전 적용에서 cart 합계 시작선만 연결하고 CartProductSection의 상품 행은 누락했다. 사용자 브라우저 주석에 따라 CartProductItem의 기존 Grid li에 `dataListRecipe({ columnGap: 'productControls' }).row`를 연결했다. 하단1px #E9EAEB와 PC columnGap16px은 공통 소유자로 옮기고 모바일8px은 기존 로컬 `_mobile` 값으로 보존한다. 사용자 확정 xs12px로 임의 변경하거나 목록 상단2px 선을 추가하지 않는다. rowGap0·PC세로16px/MO세로24px·열 구성·Typography·품절 opacity·체크/관심/수량·옵션 UI는 유지한다.

실제 검증: PC1440/MO375 상품5개씩 총10개 항목의 border-bottom·column-gap·row-gap·세로padding과 leaf 텍스트의 font-size/font-weight/color를 변경 전후 수집해 JSON 완전일치를 확인했다. PC 캡처도 확인했다. 대상 ESLint/Prettier·TypeScript·Panda·소스 그래프 생성·diff 검사 통과. 이번 좁은 스타일 연결에 프로덕션 빌드는 반복하지 않았다. 적용 경로는 기존 cart 기본·수량제한·옵션변경 상태이며 앞선 링크 표를 재사용한다. 서비스 계약 변경 없음.

## 가로 간격 case 통합 검증 (2026-11-18)

분리된 columnGap/mobileColumnGap 크기 옵션을 productControls(PC16/MO8px), addressActions(PC24/MO24px)로 통합했다. 실제 사용되지 않은 xs~xl 조합은 유지하지 않고 두 호출부를 함께 바꿨다. PC1440/MO375에서 장바구니5개·배송지4개 항목의 가로간격과 기존 rowGap/하단선 색상을 확인했다. 생략/undefined/unchanged·두 case의 raw 반응형 값·rowGap 미추가 검사를 통과했다. 대상 ESLint/Prettier·TypeScript·Panda·diff 검사 통과. 글자 스타일·본문 Typography·서비스 계약 변경 없음. 범위가 간격 API 정리에 한정되어 프로덕션 빌드는 반복하지 않았다.

## NumberStepper 디자인 시스템 스타일 (2026-11-18)

- 디자인 출처: [HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0)의 Cart Card Quantity PC/모바일 상태. `src/components/common/atoms/NumberStepper.tsx`에서 PC108×36px·숫자14px/400/150%·증감 아이콘18px, 모바일96×32px·숫자12px/400/150%·아이콘16px, 흰 배경과1px #E9EAEB 테두리를 적용한다. 기존 usePlatform과 _mobile 조건으로 명시 플랫폼도 따른다.
- 수량·min/max·onChange·입력 접근성과 minimumControl 소유권은 유지한다. 호출부가 공급하는 장바구니 삭제 아이콘은 기존16px이며 PC 시안18px과의 차이는 남는다. 품절 여부와 투명도는 기존 장바구니 fieldset/부모 책임이다. 서비스 연결 경계 변경 없음.
- PC1440/MO375 장바구니5개 수량의 계산 크기·글꼴·증감 아이콘·테두리와 스크린샷을 확인했다. 모바일 증가2→3·감소3→2, 품절 fieldset의 버튼/입력 :disabled를 확인했다. 숫자에 custom font가 사용되며 hoka400 face가 로드됨을 확인했으나 내부 font 이름은 `.`으로 반환된다. 상품상세/주문신청은 사용 계약과 타입만 확인했으며 실행 화면은 미검증이다.
- 대상 ESLint/Prettier, TypeScript, Panda 생성 통과. hoka-markup-handoff의 Panda·공통 소유권·반응형·접근성·외부 슬롯 보존을 검토했다. 공유 플랫폼·Next 경계·서비스 로직은 수정하지 않았다.

- 병합 충돌을 해결하며 마이페이지 공통 파일 이동과 EmptyState recipe를 함께 유지했다. 상품내역 빈 화면 세 곳은 제목과 구분선, 모바일 남은 공간 가운데 정렬을 유지한다.

- 재입고 알림 목록의 알림대기와 발송완료를 동일한 상태 텍스트로 표시하고 취소 버튼·확인 모달과 취소 안내 문구를 제거했다.

- 주문 배송 현황의 데스크탑 각 상태 항목에 좌우 24px 패딩을 적용하고 모바일 여백은 유지했다.

- 주문·배송 조회의 데스크탑 기간 조회와 주문 목록 사이 간격을 32px로 맞췄다. 모바일 24px은 유지한다.

- 주문 목록의 데스크탑 주문 취소·배송 조회 등 상태별 버튼에 최소 너비 107px과 오른쪽 여백 8px을 적용하고 모바일 전체 너비를 유지한다.

- 주문 목록에서 상품과 상태별 버튼 사이 간격을 16px로 맞추고 상품 정보 위 간격은 유지했다.

- 모바일 주문 그룹의 상품 정보와 버튼 사이 간격을 32px로 맞추고 상태와 상품 사이 16px, 버튼 간 8px을 유지한다.

- 주문·배송 조회에서 주문 단위와 상태별 구분선, 모바일 주문 간격 및 44px 버튼을 시안에 맞췄다. PC 버튼은 40px과 오른쪽 8px, 상품과 버튼 사이 16px을 유지한다.

- 모바일 주문 목록의 날짜·주문번호 영역은 상단 패딩 없이 하단 16px 여백과 구분선을 표시한다.

- 주문 조회의 남은 작업 트리 변경을 반영했다: 모바일 날짜 영역 패딩, 기간 조회 하단 여백, 주문 현황 가로 여백과 PC 목록 구분선.

- 주문 상세 화면의 제목과 본문 사이 데스크탑 간격을 40px로 맞추고 모바일 16px을 유지했다.

- 주문 상세의 PC 배송 조회·리뷰 작성 버튼을 최소 너비 107px, 높이 40px, 버튼 간 8px, 오른쪽 여백 8px으로 맞추고 상품과 버튼 사이 16px을 적용했다.

## 스태시 충돌 해결과 주문 스타일 우선순위 (2026-11-18)

사용자 지시에 따라 주문 조회·상세 스타일은 sallysprism의 8082d6b2·c0a441e9·2d769da4가 반영된 HEAD를 기준으로 유지했다. OrderDetails.tsx·OrdersList.tsx·OrdersProducts.tsx에는 스태시의 DataList 공통화를 적용하지 않았다. 주문 상세의 추가 상단 margin을 복원하지 않고, 주문 그룹 gap16px·PC 세로 padding0·모바일 padding24px 및 모바일 목록 간격16px을 보존한다. 표 헤더의 기존 유상품/빈 목록 타이포 분기도 유지한다. 따라서 위 세 파일은 앞선 DataList 적용 목록의 예외다. 다른 화면의 스태시 변경은 보존했으며 MyPageProductHistory는 재입고 상태 텍스트와 DataList 연결을 함께 유지했다. 소스 그래프는 screen-files로 재생성했다. 출처: 사용자 우선순위 지시, 해당 커밋과 현재 스태시 충돌 양쪽 소스. 브라우저 시각 검증은 수행하지 않았다.

이번 충돌 해결 검증: 주문 3개 파일의 HEAD 대비 diff 없음, TypeScript·대상 4개 TSX ESLint·staged OKF·diff 공백 검사 통과. okf/src의 충돌 마커와 unmerged index가 없음을 확인했다. 기존 스태시는 삭제하지 않았다. 브라우저 검증은 미실시다.

## 목록 부모가 간격과 divider를 소유 (2026-11-18)

사용자 검토에 따라 반복 항목 li 자체의 row 클래스 대신 부모 list 슬롯에서 직접 자식을 제어한다. 대상은 현재 DataList를 사용하는 장바구니·배송지·재입고·리뷰·주문/결제 상품·공지 목록이다. 다른 채팅에서 변경된 주문 화면 등 비대상 코드는 덮어쓰지 않는다.

- 일반 list 선택자는 `& > :is(li, [data-list-item])`이다. li는 별도 클래스 없이 부모가 제어한다. 기존 article/div 구조가 필요한 배송지·재입고·결제 상품은 data-list-item 속성만 표시하고 HTML·열 구성·Typography는 유지한다. 같은 부모의 머리글과 중첩 목록에는 적용하지 않는다.
- 공지사항은 linkedList 슬롯의 `& > li > a`가 선을 소유한다. 선을 li로 옮겨 높이를1px 늘리지 않고 기존 링크 박스·최소높이·키보드 포커스·마지막 선을 유지한다.
- columnGap case는 productControls16/8px, addressActions24/24px에 더해 실제 기존값 보존을 위한 flush0/0px·metadataColumns0/8px을 유지한다. rowBorder는 동일 부모 슬롯에서 관리하며 rowGap·padding·폰트·컬럼 결정은 기존 소유자를 유지한다. 기존 row 슬롯 API는 유지하지만 현재 production 호출은 부모 list/linkedList로 전환했다.
- 장바구니 전체선택 HStack의 하단1px #E9EAEB를 제거하고 상품 목록 ul의 상단1px #E9EAEB로 옮겼다. 검정2px로 통일하지 않는다. 부모가 시작선과 항목divider를 함께 관리하고 실제 항목 위치와 크기는 유지한다.

검증: PC1440/MO375 여섯 경로12개 화면에서 전후 font-size/font-weight/color·columnGap/rowGap·경계선과 크기를 수집했다. 공지PC의 초기 숨김 상태를 제외한 비교는 차이가 없었고, 공지PC는 표시 완료 후 링크높이74px·하단1px #E9EAEB를 재확인했다. cart ul상단1px #E9EAEB·선택영역 하단0px과 li에 개별 recipe 클래스가 없음을 확인했다. cart/공지PC 캡처를 확인했다. 대상 lint/format·타입·Panda·소스그래프·diff 검사 통과. 본문 Typography·서비스 계약은 변경하지 않았다. 프로덕션 빌드는 이번 소유권 이동에서 반복하지 않았다.

## DataList 미사용 슬롯·중복 정리와 상단선 case 통합 (2026-11-18)

TypeScript 심볼 추적으로23개 호출을 확인했다(cell8/list5/root5/header4/linkedList1). 별칭·raw 호출 포함 row 참조와 할당 후 미확정 접근은0건이어서 row 슬롯을 삭제했다. base와 default rowBorder.subtle에 겹친 list/linkedList divider 선언은 기본 variant로 단일화하고, 두 직접 자식 선택자의 border 슬롯 구성은 dividerSlots 함수로 공유한다. heading/headingBold의 공통PC 글자 스타일은 headingText로 묶되 서로 다른 모바일 굵기는 유지한다. 선택자의 범위·선의 색상/두께·글자·간격값은 바꾸지 않는다.

상단선은 분리된 mobileTop을 제거하고 `top` 하나로 PC·모바일 세트를 선택한다. 목록 기본값은 strong이며 boundary의 기본 unchanged는 선을 추가하지 않는다. 모든 옵션은 생략/명시적 undefined에서 각각의 기존 기본값을 보존한다.

| top case      | PC                      | 모바일                  |
| ------------- | ----------------------- | ----------------------- |
| none          | 선 없음                 | 선 없음                 |
| strong        | 2px #000000             | 2px #000000             |
| emphasis      | 2px border.strong(#111) | 2px border.strong(#111) |
| thinStrong    | 1px #000000             | 1px #000000             |
| thinSubtle    | 1px #E9EAEB             | 1px #E9EAEB             |
| strongToThin  | 2px #000000             | 1px #000000             |
| desktopStrong | 2px #000000             | 선 없음                 |

실제 원래 조합에 따라 결제 상품·재입고 목록과 공지 상세는 strongToThin, 리뷰/공지 목록은 desktopStrong으로 호출부를 변경했다. emphasis를 예시만 보고 모바일1px 검정으로 바꾸지 않고 현재2px #111을 유지했다. initializer에서 topBorders 자체를 참조하지 않도록 공통 primitive를 먼저 선언한다.

검증: 변경 전 recipe를 저장소 밖에 보관하고, 기존 옵션을 새 top case로 대응시킨3600개 조합에서 제거된 row를 제외한 모든 슬롯의 raw 스타일 객체가 동일함을 확인했다. 기존 boundary 스타일·기본값·undefined도 확인했다. TypeScript 심볼 재검사에서 나머지5개 슬롯의23개 사용처는 유지됐다. PC1440/MO375 cart·재입고·공지목록/상세·결제의 계산 경계선을 확인했다. 대상 ESLint/Prettier·TypeScript·Panda·대상 diff 검사 통과. DOM·Typography·본문·서비스 계약 변경 없음. 이번 스타일 등가 정리에서 전체 프로덕션 빌드는 반복하지 않았다.

## DataList 간격 기본값 생략 (2026-11-18)

사용자 최신 지정에 따라 columnGap 기본값을 flush(항목 내부 가로0)로 두고 리뷰·결제 부모의 명시적 flush를 제거했다. 머리글-본문 사이 기존 세로0과 본문 rowGap/padding은 유지하며, 가로간격과 세로간격을 같은 옵션으로 해석하지 않는다. columnGap을 생략하거나 undefined/flush를 지정한 결과는 같다. 명시적 unchanged는 가로값을 추가하지 않는 기존 opt-out이다. productControls(16/8px), addressActions(24/24px), metadataColumns(0/8px)는 기존값을 유지한다.

기본값 변경 직전의 명시적 flush 전체 슬롯 raw 결과와 변경 후 생략 결과가 동일함을 검사했다. row 제거·top case 대응3600개 조합 검사도 다시 통과했다. 대상 lint/format·Panda·TypeScript·대상 diff 검사 통과. 실제 사용처의 디자인·DOM·Typography·서비스 동작은 변경하지 않았다.

## DataList 같은 부모의 root/list 통합 (2026-11-18)

root와 list를 같은 요소에 배열/join으로 적용하던 구조를 root 하나로 합쳤다. root가 top 시작선과 직접 자식 li/data-list-item의 columnGap·divider를 함께 소유한다. 별도 list 슬롯과 호출은 제거했다. header/cell과 공지 링크 박스용 linkedList는 다른 DOM 책임이어서 유지한다. 명시적 top unchanged는 시작선을 추가하거나 기존 선을 지우지 않는 옵션이며, 다른 부모가 상단선을 이미 소유하는 목록에 사용한다. 기본 strong과 생략/undefined 동작은 유지한다.

| 부모 소유자 | 단일 root 옵션                                                      | 보존 값                                                   |
| ----------- | ------------------------------------------------------------------- | --------------------------------------------------------- |
| cart 상품ul | top thinSubtle, columnGap productControls                           | 상단1px #E9EAEB, PC16/MO8px, 항목회색선                   |
| 결제 상품   | top strongToThin                                                    | PC2px/MO1px 검정, 항목가로0·회색선                        |
| 재입고      | top strongToThin, columnGap metadataColumns                         | PC2px/MO1px 검정, 가로0/8px·회색선                        |
| 배송지 목록 | embedded이면 top strong, 아니면 unchanged; columnGap addressActions | 모달상단2px 검정/기존 일반목록 선 소유권, 가로24px·회색선 |
| 리뷰 본문ul | top unchanged                                                       | 바깥 머리글의 상단선 유지, 본문가로0·회색선               |

검증: 변경 전 root와 list의 raw 스타일을 병합한 결과와 변경 후 root가8400개 기존 옵션 조합에서 동일했다. header/linkedList/cell도 모든 조합에서 동일했고 기존 list 전용 호출은 top unchanged에 대응함을 검사했다. defaults/undefined도 확인했다. PC1440/MO375 cart·결제·재입고·배송지 모달·리뷰의 상단선/하위가로간격/divider를 계산 스타일로 확인했다. 배송지PC는 modal 표시 완료를 기다려2px 검정·24px·회색1px을 별도 확인했다. 대상 lint/format·Panda·TypeScript·대상 diff 검사 통과. DOM·Typography·색상·간격·서비스 계약은 변경하지 않았다. 이번 등가 통합에서 전체 빌드는 반복하지 않았다.

## DataList 전체 호출부 중복 스타일 감사 (2026-11-18)

TypeScript 심볼·alias·raw 접근을 다시 추적해 슬롯 호출20개(root7/header4/cell8/linkedList1)를 확인했다. 미확정 변수 저장·row/list 참조는 없으며 같은 부모의 root 중복/배열 결합도 없다. boundary 사용처와 해당 스타일 객체도 함께 확인했다.

- cart·결제 상품·재입고·배송지 부모는 root 하나로 상단선·직접 자식 간격·divider를 소유한다. 리뷰는 바깥 머리글 root와 다른 본문ul root이므로 유지한다. 공지는 실제 링크 박스에 선이 있어 별도 ul의 linkedList를 유지한다. header/cell 역시 다른 요소의 책임이다.
- 호출부 직접 자식에는 recipe와 겹치는 유효 border/columnGap 재선언이 남지 않았다. 부모 자체의 gap/rowGap·자식 내부의 중첩 배치·패딩은 recipe의 항목 columnGap과 다른 책임이므로 유지한다.
- AddressList 부모의 `_mobile`에는 base gap과 동일한 embedded gap6와 무효 borderTop undefined가 남아 있어 객체 전체를 제거했다. base의 embedded24px/일반0px 부모 간격과 자식24px 가로간격은 그대로다.
- 배송조회 th의 검정 borderBottom은 일반 셀 회색선보다 우선해야 하는 선언이다. boundary.raw bottom으로 단순 치환했을 때 CSS 생성 순서로 회색이 우선하는 것을 브라우저에서 확인하여 기존 선언을 복구했다. 최종 ModalDialog.recipe는 감사 전과 내용이 동일하며 이를 중복으로 취급하지 않는다.

실제 검증: cart·결제·재입고·작성리뷰·배송지 일반/모달·공지·배송조회8경로의 PC1440/MO375 총16개 자료를 수집했다. 버튼 전환 중의 색상 차이는 별도 확인했으며 전체16개 raw 자료가 완전히 동일하다고 주장하지 않는다. 최종 배송지 일반 부모gap0/모달gap24px·항목columnGap/rowGap24px·하단1px #E9EAEB를 양 플랫폼에서 확인했다. 배송조회 th 네 개의 하단1px #000000도 양 플랫폼에서 확인했다. 본문 Typography·열 구성·실제 디자인값·상태/서비스 계약은 유지한다. 대상 ESLint/Prettier·TypeScript·Panda·대상 diff 검사 통과. 변경은 중복/no-op 선언 제거라 전체 빌드는 반복하지 않았다.

## 배송지 여백·더보기400·주문 머리글H9 (2026-11-18)

사용자의 최신 화면 피드백을 반영했다. 배송지 목록의 부모 pt24/gap24 대신 각 article에 py24를 적용한다. 내부 columnGap24/rowGap24와 항목의 1px #E9EAEB 구분선은 유지한다. 결제 목록 모달에서만 기존 contentClassName으로 빈 ::before를 숨기고 등록·수정 폼 구분 영역은 유지한다. 제목의 동일 조건 분기와 중복 모바일 border 선언을 제거했다. 제목 PC pb40/MO pb32 및 2px 검정선은 유지한다.

Button.loadMore 문구와 숫자는 PC·모바일 모든 appearance에서400으로 고정한다. labelProps.weight 타입은 호환성을 위해 남기되 공통 규칙을 바꾸지 않는다. 일반 Button에는 적용하지 않는다. 콜백 미연결만으로 disabled 처리하지 않는 규칙은 유지한다. 사용자 최신 지시를 AGENTS.md에도 반영했다.

주문 조회의 상품/옵션정보·수량·가격 머리글만 DataList headingBold/heading 셀 case로 연결했다. 상품 존재 여부와 관계없이 Pretendard normal20px/700, line-height24px, letter-spacing -0.02em, 검정, flex 중앙 정렬이다. 기존 모바일 숨김과 본문의 Typography·열 너비·간격·경계선은 유지한다. 앞선 스태시 우선순위 기록의 머리글 타이포 분기 유지는 최신 사용자 지시로 대체한다.

실행 검증: 결제 배송지 목록 PC1132/MO375에서 부모 pt0/gap0, 항목 py24/columnGap24/회색 구분선 및 목록 pseudo 숨김을 확인했다. 등록·수정의 pseudo는 유지된다. 마이페이지 배송지 기본·빈 상태의 제목 여백과 선을 PC/MO에서 확인했다. 결제 배송지·마이페이지 배송지·공지·리뷰·FAQ·상품 상세 PC1440/MO375의 더보기 및 모든 하위 텍스트가400임을 확인했다. 주문 조회 기본·빈 상태 PC1225의 세 머리글 모두20px/700/24px/-0.4px/#000/normal/flex 중앙 정렬, MO375의 머리글 숨김을 확인했다. 대상 ESLint/Prettier와 TypeScript 검사를 통과했다. Panda와 소스 그래프를 생성했다.

최종 production build도 통과했으며 정적 페이지163개를 생성했다.

## 주문 취소·반품 상품 선택 목록 스타일 소유권 (2026-11-19)

OrderClaimRequest의 상품 선택 목록은 DataList root가 소유한다. top thinStrong/columnGap unchanged/itemLayout productSelection을 기존 Stack css에 연결하고 직접 HStack에 data-list-item을 표시한다. 목록 gap0과 상·하단1px 검정선, 항목 gap16/py16/상단 정렬과 항목 사이1px #E9EAEB를 유지하며 마지막 항목의 중복선은0이다. itemLayout 기본 unchanged는 배치를 추가하지 않는다. ModalDialog recipe의 미사용 products 슬롯과 claim 상품 배치 선언은 제거했다. 쿠폰 전용 product 슬롯 및 본문 Typography·데이터·선택·수량 콜백은 유지한다.

검증: 취소 신청과 반품 신청 고정 URL(/mypage/orders/preview-cancel-request, /mypage/orders/preview-return-request)에서 PC1225/MO375 목록선·gap·항목 padding·구분선·정렬의 계산값을 확인했다. DataList itemLayout 생략/undefined/unchanged의 기존 raw 기본 스타일과 쿠폰의 유지 슬롯 스타일은 전후 동일하다(Panda py/paddingBlock 동의어 정규화). 대상 ESLint/Prettier, TypeScript, Panda 생성 및 소스 그래프 재생성을 통과했다. 새 경로나 서비스 계약은 추가하지 않았다.

## 배송조회 상품추적 시안 반영 (2026-11-19)

배송조회 PC·모바일 시안을 구조화해 확인하고 상품추적 표를 집배점/구분/처리일자 3열로 맞췄다. 집배점은 기존 destination 표시 데이터, 구분·일시는 기존 이력 fixture를 재사용한다. 모바일 시안의 후속4열 행은 기본3열과 구조가 달라 임의 데이터를 추가하지 않았다. 기본정보·단계·서비스 계약은 유지한다.

DataList itemLayout trackingTable이 기존 table DOM의 시작선2px 검정·머리글 하단1px 검정·본문 하단1px #E9EAEB와 셀 여백을 소유한다. 머리글은 PC14px/400/py16, MO12px/400/py12이며 검정이다. 양옆 padding2px으로 열 사이4px을 구성하고 앞 두 열은 PC144px/MO84px(텍스트140/80px)이다. 날짜는 기존 The Future HOKA를 유지하고 시안의400으로 변경했다. ModalDialog의 table 슬롯과 해당 중복 스타일은 제거했다. 다른 DataList 옵션의 기본값은 유지한다.

검증: PC1920 및 MO375 브라우저 계산값에서 머리글 크기·굵기·여백·열너비·검정선, 본문 회색선과 날짜400을 확인했고 모바일 캡처를 확인했다. 대상 ESLint·Prettier·TypeScript·Panda 생성·소스그래프 재생성 통과. hoka-markup-handoff 기준으로 기존 table/caption/th scope 의미·상태 소유권·본문 데이터와 반응형 경계를 점검했다. 이번 변경 후 전체 production build는 실행하지 않았다. 디자인 출처: [HOKA 화면 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

## 취소·반품내역 DataList 재연결 (2026-11-19)

ClaimHistoryList PC 부모 root가 상단2px 검정과 직접 data-list-item의 하단1px var(--color-border-subtle)을 소유한다. semanticSubtle case로 기존 토큰 참조를 보존한다. 머리글은 DataList header/cell headingBold/heading으로 연결하고 기존20px/700·py20·검정 하단1px 및 열너비를 유지한다. 모바일 ul root는 top none/rowBorder strong/columnGap unchanged로 항목 검정 하단1px을 소유한다. 항목의 중복 border와 로컬 머리글 스타일은 제거했다. 본문 Typography·PC pt32/pb32 및 모바일 목록gap24·상세 콜백은 유지한다.

PC1440 일반 목록의 회색 항목선·머리글20px/700과 MO375 검정 항목선을 확인했다. /mypage/returns/preview-empty의 PC 머리글 py20·상단2px/하단1px 검정선 및 빈 상태 유지도 확인했다. TypeScript·대상 ESLint/Prettier·Panda·소스그래프 생성을 수행했다. 기존 EmptyState 높이·선 소유권과 주문 조회 화면 계약은 유지한다.

## 머리글 셀 스타일의 부모 소유권 (2026-11-19)

리뷰·결제·재입고·주문·취소반품·공지 머리글의 개별 span recipe 호출을 제거했다. 기존 부모 root에 headerTypography/cellVariant를 지정하고 직접 머리글은 data-list-header, 셀은 data-list-cell로 표시한다. DataList는 이 표시가 있는 직접 머리글의 직접 셀만 선택하며 본문 typography에 전파하지 않는다. 기존 cell 슬롯 API는 호환성을 위해 유지한다. 공지는 noticeColumns로 title/date의 왼쪽 정렬과 padding16/32px을 부모에서 소유하며 기본 중앙 정렬보다 높은 선택자 우선순위를 둔다. 기존 글자 크기·굵기·transform·간격·경계선은 유지한다.

최신 사용자 요청으로 리뷰 정렬/총건수 아래의 목록 시작선만 제거했다(top none). 머리글 하단1px 검정과 항목 하단1px #E9EAEB는 유지한다. 리뷰 빈 상태의 기존 머리글 미표시와 모바일 머리글 숨김도 유지한다.

검증: 기존 headerTypography6종/cellVariant4종의24개 조합에서 cell raw값 동일성을 확인했다. PC1440 결제·재입고·주문·취소반품·리뷰20px/700/중앙 정렬과 공지16px/600/왼쪽 정렬·셀별 padding을 확인했다. 리뷰 작성완료 빈 상태의 셀0개 및 MO375 머리글 숨김을 확인했다. 리뷰 최종 시작선0px·머리글 하단검정1px·두 항목 회색1px도 확인했다. 대상 ESLint/Prettier·TypeScript·Panda 생성·소스그래프 재생성을 수행했다. 전체 production build는 이번 변경 후 실행하지 않았다.

최신 추가 확정: 리뷰 머리글 자체의 상단에는 DataListBoundary top strong을 기존 header raw 스타일과 합쳐2px 검정선을 적용한다. 정렬 영역/바깥 root의 상단선0은 유지한다. PC1253에서 머리글 상단2px·하단1px 검정과 바깥 root0px을 확인했다. 모바일 머리글 숨김은 유지한다.

## 상품 문의 목록 DataList 연결 (2026-11-19)

ProductDetailContent의 InquiryBoard Accordion 부모 root에 itemLayout inquiryAccordion을 연결했다. 직접 항목 div의1px var(--color-border-default) 구분선과 표시한 data-list-columns의 PC columnGap0/MO12px을 관리한다. 기존 rowGap0/MO12px은 InquirySubject 소유자에서 유지한다. 헤더 하단1px 검정선은 DataListBoundary bottom strong으로 연결하고 중복 itemClassName은 제거했다. 본문 Typography·열너비·minHeight·패딩·공개/비공개·질의 펼침·더보기 계약은 변경하지 않는다. 신규 래퍼/route는 만들지 않았다.

검증: PC1440에서 항목 구분선1px #D8D8D8 및 열간격0을 계산값으로 확인했다. 모바일12px은 원래 반응형 값을 그대로 이전했으며 이번 브라우저 조사에서는 보이는 모바일 문의 배치의 계산값 검증을 완료하지 못했다. TypeScript·대상 ESLint/Prettier·Panda·소스그래프 생성 통과. 전체 build는 이번 변경 후 실행하지 않았다.

## 商品 상세 모바일 제목·건수 확정값 (2026-11-19)

사용자 지정으로 상품 상세 리뷰·상품문의 제목의 모바일 값을 Pretendard normal20px/900/120%/자간-0.02em/#000으로 맞췄다. 건수는 기존 The Future HOKA를 사용하며20px/500/120%/자간0px/#000이다. 같은 파일의 sectionHeadingStyles에서 공통 관리하고 기존 ContentHeader/ContentSection titleProps와 건수 Typography에 적용한다. 상품문의 default 게시판·PC 값·본문·상태 계약은 유지한다.

MO571에서 리뷰/상품문의의 제목20px/900 및 건수20px/500을 확인했으며 최종 로딩 후 검정과24px 행간을 확인했다. 자간0은 Panda 숫자토큰 해석을 피하도록0px로 명시했다. 대상 ESLint/Prettier·TypeScript·Panda·소스그래프 생성 통과. 전체 build는 이번 변경 후 실행하지 않았다.

## ContentHeader 선택형 제목 보조 요소 (2026-11-19)

prefix/suffix/count/countProps를 선택 props로 추가했다. prefix·suffix·count를 모두 생략하거나 undefined로 전달하면 기존 제목 children을 그대로 렌더링한다. count는0도 표시하며 괄호를 공통 생성한다. 보조 요소가 있을 때만 제목 Typography 내부의 Flex as span이 baseline/gap0.25em/wrap으로 prefix·title·count·suffix를 배치한다. 기존 h1~h6·action·description·eyebrow·textGroupProps는 유지한다.

variant 기본값은 컴포넌트 파라미터와 recipe 모두 standard이며 스타일 override를 추가하지 않는다. productSection을 명시하면 기존 상품 상세 모바일 제목20px/900, 숫자 HOKA20px/500/24px/검정 규칙을 적용한다. 페이지의 sectionHeadingStyles는 제거하고 리뷰·상품문의에 count와 productSection을 연결했다. countProps로 기존 PC body1/medium을 유지한다.

TypeScript와 대상 ESLint/Prettier·Panda·소스그래프 생성 통과. MO571의 리뷰 제목20px/900 및 숫자20px/500/행간24px을 확인했다. 옵션 없는 기존 사용처는 분기/기본 스타일을 유지하고 기존 호출자 전체 타입검사를 통과했다. prefix/suffix를 붙인 실제 서비스 화면의 실행 검증은 하지 않았다.

다른 사용처 조사: ContentHeader/ContentSection의 제목 JSX를 소스 AST로 확인했다. 상품 상세 리뷰·문의는 전환했고, 같은 InquiryBoard의 default 제목 합성 분기는 현재 실제 호출이 product뿐이라 별도 사용 화면으로 세지 않는다. 검색 결과 제목은 숫자가 문장 중간에 있어 괄호 count로 바꾸면 문구가 달라진다. 쿠폰·마이페이지 리뷰·상품목록의 총건수는 별도 정렬/요약 영역이므로 제목 count로 임의 이동하지 않는다.

ContentHeader 선택 props 변경 후 최종 production build가 통과했으며 정적 페이지163개를 생성했다.

## 선택 옵션 목록 DataList 소유권 (2026-11-19)

ProductSelectedOptions의 ul에 DataList root(top unchanged/columnGap unchanged/itemLayout selectedOptions)를 연결했다. 부모가 직접 li의 회색 하단1px 및 data-list-option의 gap12/py16, 내부 data-list-controls의 columnGap12를 관리한다. 기존 Stack/Flex/ul/li 구조와 내부 rowGap12·타이포·합계2px 검정선·수량 및 삭제 callback·스크롤 소유자는 유지한다. 마지막 항목 회색선도 기존대로 유지한다.

options-selected와 options-scroll 고정 경로에서 PC1440/MO571의 모든 옵션 py16/gap12/columnGap12 및1px #E9EAEB를 계산값으로 확인했다. 수량·삭제 동작과 실제 스크롤 제스처는 이번에 별도로 실행하지 않았다. 대상 ESLint/Prettier·TypeScript·Panda·소스그래프 생성 검사를 수행했다. 전체 build는 이번 변경 후 실행하지 않았다.

## NumberStepper trash 옵션과 아이콘 고정 정책 (2026-11-19)

- 사용자 요청으로 `NumberStepper`에 기본값 false인 선택적 `trash`를 추가했다. 최신 사용자 지시에 따라 생략·undefined·false는 수량1에서 비활성 trash를 표시하고 true는 수량1에서 활성 trash를 표시한다. 수량2 이상은 기존 minus와 min 제한을 유지한다. 기존 minimumControl 슬롯은 trash true와 타입상 배타적이다. 장바구니는 개별 Button/Icon 슬롯 대신 trash를 사용한다. `onTrash`는 선택적 클릭 콜백이며 현재 장바구니에는 연결되지 않은 표시 fixture다. 실제 삭제·pending·실패/재시도·성공 후 갱신은 식별자를 가진 호출부 책임이고 요청 구현은 추가하지 않았다.
- 첨부 스크린샷과 비교해 plus/minus SVG의24px 캔버스 내부4px 여백 때문에 작아진 도형을 maskSize/WebkitMaskSize150%로 보정했다. 프레임은 PC18px/MO16px이며 공통 trash도 동일하다. 전날 기록의 PC trash16px 외부 슬롯 예외는 이번 공통화로 대체된다. 프레임·실제 도형 크기·여백 보정을 임의 변경하지 않는 사용자 확정 정책을 AGENTS.md에 추가했다. 디자인 링크나 리팩터링만으로 변경 승인을 추정하지 않는다.
- 실제 검증: 장바구니 PC1440/MO375 스크린샷, 모든 수량 버튼의18/16px 프레임과 증감150% 마스크, 품절 fieldset 비활성 확인. 증가2→3과 키보드 감소3→1 후 trash 전환 확인. 취소 신청 고정 URL의 PC/MO 기본 수량1에서 minus :disabled 확인. 임시 실행 검사로 생략/undefined/false/true×수량1/2의8개 분기와 onTrash 전달 확인. 대상 ESLint/Prettier·TypeScript·Panda 통과. 공통 소유권·Panda·반응형·버튼 type과 외부 슬롯 호환성을 hoka-markup-handoff 기준으로 검토했다.
- 출처: 사용자 요청·첨부 수량 상태 스크린샷·AGENTS.md와 작업 트리 `src/components/common/atoms/NumberStepper.tsx`, `src/app/cart/_components/CartProductSection.tsx`. 서비스 API·공유 플랫폼 변경 없음.

### 수량1 비활성 trash 변경 (2026-11-19)

사용자가 기본 minus disabled를 trash disabled로 변경했다. 수량1의 버튼은 항상 공통 trash이고 trash 기본 false는 disabled, true는 활성(상위 fieldset disabled는 우선)이며 클릭은 활성일 때만 onTrash로 연결한다. PC18/MO16px 및 증감150% 마스크 고정 정책은 유지한다. PC1440/MO375 취소 신청의 수량1 trash :disabled와 장바구니 활성/품절 휴지통·수량2 minus를 확인했다. TypeScript·대상 ESLint/Prettier 통과. 과거 기본 minus 확인 기록은 당시 검사 이력이며 현 계약은 이 항목이 우선한다.

## 문의 빈 영역·사이즈 오류·FAQ 간격 반영 (2026-11-19)

상품 상세 PC/MO 시안을 확인했다. productInquiry 빈 영역은 PC328px/MO150px 높이의 flex 중앙 정렬이며, 문의와 고시·배송·관리 안내를 기존 product-inquiries Stack에 묶어gap24px로 관리한다. 모바일 문의 제목·문의하기 아래16px 간격의 선과 필터 행 py16px을 적용했다. 제목/필터 체크박스는 하나의 트리를 유지하며 PC 배치를 보존한다. EmptyState의 다른 테이블/공지/heading 확정 규칙은 변경하지 않는다.

사이즈 미선택 오류는 detail appearance에서만 제목·선택그리드 전체를1px #CC0000/반경4px으로 감싼다. PC padding4px/MO6px과 바깥 오류 문구까지gap8px을 적용한다. 기존 옵션 내부 너비는 음수 가로 margin으로 보존한다. 개별 invalid pill outline만 그룹에서 제거하며 FormField invalid/aria-describedby·오류 alert는 유지한다. 모바일 오류 상태의 그리드는4열, 제목-그리드 간격14px이다. 오류 문구는 PC14px/400/150%/#CC0000, MO13px/500/130%/#E10F00으로 맞췄다. 미사용 추천 문구는 추가하지 않는다. 정상 detail·cart branch 및 선택/품절·가이드 callback은 유지한다.

FAQ Accordion root가 DataList top strong과 faqAccordion 유형으로 기존 질문 minHeight74/MO58·py24/MO16·gap16 및 접힘 상태 회색 inset divider를 소유한다. 기존 질문 Typography와 펼친 답변을 유지한다. 시작선 아래 section paddingTop32/MO8을 제거했다. 빈 결과는 기존 EmptyState를 유지한다.

실행 확인: PC1920/MO375에서 문의 높이328/150·flex 중앙 정렬·부모gap24, 사이즈 그룹1px/반경4/padding4·6/개별 outline없음/오류 문구, FAQ section pt0·시작선2px·질문py24·16을 계산값으로 확인했다. 문의 모바일 영역 캡처를 확인했다. TypeScript·대상 ESLint/Prettier·Panda·소스그래프 생성을 수행했다. hoka-markup-handoff 기준으로 소유권·기존 DOM 의미·반응형·FormField 연결과 표시 fixture 경계를 점검했다. 외부 API·신규 상태 URL·데이터 계약은 추가하지 않았다. 디자인 출처: [상품 상세 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

최종 추가 확인: 모바일 사이즈 오류 문구13px/500/16.9px/#E10F00 계산값을 확인했다. 전체 production build는 정적 페이지163개 생성까지 통과했으며 이후 오류 문구의 Panda 조건 중첩 우선순위만 수정·재생성해 실행 확인했다.

## 공지 머리글 열 정렬 (2026-11-19)

제공된 공지 목록 PC 시안의 제목 fill 열/등록일 hug 열 중앙 정렬을 DataList noticeColumns에 반영했다. 제목은flex1/minWidth0/중앙, 등록일은flexShrink0/중앙이며 기존 padding16/32px·글자16px/600·하단선·본문 정렬은 유지한다. 사용자 요청은 정렬 범위이므로 시안의 다른 타이포 차이를 일괄 반영하지 않았다. 모바일 머리글 숨김은 유지한다. PC1920 목록844px에서 제목열739.47px·날짜열104.53px과 두 셀 중앙 정렬을 계산값으로 확인했다. MO375의 기존 머리글 숨김도 확인했다. 타입·Panda·대상 lint/format·소스그래프를 수행했다. 출처: [공지 목록 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

## PC 헤더 account 링크 배치 (2026-11-19)

PC 헤더는 검색 → account 아이콘 및 상태별 텍스트 → 장바구니 순서다. account와 텍스트는 4px, 이 묶음과 장바구니는 PC16px 간격을 사용한다. 로그인 시 `마이페이지`, 비로그인 시 `로그인 | 회원가입`이며 기존 회원 이름 표시는 제거했다. 모바일의 account·장바구니 간격6px과 텍스트 미표시는 유지한다. PC1572px 스크린샷·좌표 및 MO390px DOM을 확인했고 대상 ESLint·전체 TypeScript 검사를 통과했다. 비로그인 화면의 브라우저 검증은 미실행이다.

출처: `src/context/ShopShell.tsx` 작업 트리와 localhost 실행 화면; Codex 작성·검토, 2026-11-19.

## 고객센터 배송·관리 안내 갱신 (2026-11-19)

SupportTabs의 care/shipping-returns에만54/44px와 PC20/MO16px 탭 문구를 적용했다. default/guide/terms 옵션은 유지한다. CareInstructions의 care만16/14px 본문과16/10px 목록 간격을 적용하고 상품 상세의 default 데이터·스타일은 보존한다. [화면별 수치와 실행 검증](support-design.md#배송반품과-관리-안내-최신-시안-반영-2026-11-19)을 참고한다. 탭 URL·키보드와 PC/MO 실행을 확인했으며 terms의 기존40px PC 탭도 확인했다.

## 로그아웃 확인의 로컬 헤더 전환 (2026-11-19)

마이페이지 로그아웃 확인은 셸의 퍼블리싱 전용 로그인 표시 해제 Context를 호출한 뒤 창을 닫는다. 확인창 닫기는 표시를 유지한다. PC·모바일의 기존 헤더 조건부 UI를 공유하며 새로운 인증 화면이나 복제 트리를 만들지 않는다.

출처: `src/context/ShopShell.tsx`, `src/context/ShopPreviewContext.ts`, `src/app/mypage/_components/MyPageContent.tsx` 작업 트리; Codex 작성, 2026-11-19.

검증(2026-11-19, Codex): 브라우저 PC에서 확인창 닫기 후 마이페이지 표시 유지, 확인 후 로그인·회원가입 링크(`/login`·`/signup`) 전환과 현재 경로 유지, 새로고침 후 초기 표시 복구를 확인했다. MO390px 확인 후 account 마이페이지 아이콘 제거도 확인했다. 대상 ESLint·Prettier 및 전체 TypeScript 검사 통과.

## 배송·반품 탭과 연락처 표시 보정 (2026-11-19)

사용자 화면 코멘트를 우선해 shipping-returns의 선택 탭만700, 미선택400으로 표시한다. 지정 PC 탭의 구조화 데이터는 공통16px/400을 반환했으며 선택 굵기는 사용자 지정 보정값이다. STEP1~6 라벨·운영시간09:00~18:00·TEL.전화번호 전체는500이며 설명 본문400은 유지한다. 반품처 전화 1551-0458은 usePlatform의 mobile일 때만 밑줄과 tel:15510458 링크를 제공하고 PC에서는 일반 텍스트로 표시한다. 데이터·쿼리·탭 상태 소유자는 유지한다.

PC1461/MO375에서 선택700·미선택400, 탭 전환 후 굵기 이동과 STEP6개500/본문400을 계산값으로 확인했다. 대상 ESLint/Prettier·TypeScript 검사를 수행했고 관련 Panda 스타일을 생성했다. hoka-markup-handoff 기준으로 기존 공통 옵션의 범위·Typography·플랫폼 소유권과 단일 표시 트리를 점검했다. 전체 build는 이번 보정 후 실행하지 않았다. 출처: 사용자 화면 코멘트, [배송·반품 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 src/components/common/molecules/SupportTabs.tsx와 src/app/support/after-sales/_components/AfterSalesContent.tsx.

추가 실행 확인: PC1297→MO375→PC1297 리사이즈에서 전화번호 표시 유지·모바일만 밑줄/tel 링크·PC 링크 제거와 운영시간500을 확인했다.

## 고객지원 공통 선택 탭·관리 소제목 굵기 (2026-11-19)

사용자 공통 적용 요청에 따라 shipping-returns 한정 선택 굵기를 제거하고 SupportTabs 목록의 active 탭과 표시 span에700을 적용했다. care·shipping-returns·terms·guide·default·scrollable 모두 같은 선택 규칙을 사용한다. 미선택 굵기와 타이포·높이·밑줄·쿼리·키보드 계약은 유지한다. scrollable의 기존800은700으로 통일한다. 관리 안내 CareInstructions는 care 옵션의 번호 소제목만500으로 표시하며 신발10개·의류용품3개가 공유한다. 상품 상세가 사용하는 default 스타일은 유지한다. 출처: 사용자 화면 코멘트와 작업 트리 src/components/common/molecules/SupportTabs.tsx, src/components/care-guide/CareInstructions.tsx.

## 관리 목록의 CSS 가운데점 (2026-11-19)

사용자 요청에 따라 CareContent 요약 li와 CareInstructions care 본문 li의 ::before가 가운데점(·)을 표시한다. 문자열 앞 하이픈·HTML 엔티티와 care 전용 별도 기호 span은 제거했다. 기존 Flex/Stack/HStack·ul/li 의미와 PC3열/MO세로·본문 들여쓰기는 유지하며 flex gap으로 줄바꿈의 시작선을 맞춘다. marker는 PC16/24px·MO14/21px, text-subtle색·flexShrink0이다. 번호 소제목500과 본문400은 유지하고 상품 상세 default의 기존 기호는 변경하지 않았다. 이전 엔티티 적용 기록보다 이 구현이 우선한다. 출처: 사용자 화면 코멘트 및 [관리 안내 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 CareContent.tsx·CareInstructions.tsx.

검증: PC1398/MO375에서 care·shipping-returns·terms·guide의 선택700/미선택400과 care 탭 전환을 확인했다. 신발10개·의류용품3개 소제목500 및 요약/본문 ::before 가운데점·24/21px 행간·가로 넘침 없음을 확인했고 모바일 신발 스크린샷을 검토했다. 대상 ESLint/Prettier·TypeScript·Panda를 수행했다. default는 publishing-guide 사용처가 있으며 이번 실행 검증에는 포함하지 않았다. scrollable은 실제 라우트 소비자가 없어 코드 분기로 검토했다. hoka-markup-handoff 기준의 소유권·Panda primitive·목록 의미·기본 옵션과 상품 상세 계약 보존을 확인했다. 전체 build는 재실행하지 않았다.

## 관리 안내 앵커의 헤더 여백 (2026-11-19)

요약 링크를 눌렀을 때 고정 헤더가 번호 소제목을 가리는 문제를 CareInstructions의 care 옵션 앵커 대상에서 수정했다. scrollMarginTop은 calc(var(--layout-site-header-height) + 16px)이며 기존 공통 헤더 높이PC88/MO52px를 사용한다. native hash 링크·URL·표시 트리·키보드 계약은 유지하고 JS 스크롤이나 공통 헤더 변경은 추가하지 않았다. default 옵션에는 적용하지 않는다. 출처: 사용자 화면 코멘트, 작업 트리 src/components/care-guide/CareInstructions.tsx·기존 src/styles/global.scss의 헤더 변수.

실제 검증: PC1398px에서 첫/여섯 번째 링크 클릭 후 대상top104px, MO631/375px에서top68px를 확인했다. 각각 헤더88/52px 아래16px 여백으로 제목이 노출된다. 대상 ESLint·Panda 생성 통과, Prettier 적용. hoka-markup-handoff 기준으로 기존 native fragment·플랫폼 변수·옵션 범위를 점검했다. 텍스트/스타일 보정 이후 전체 빌드·타입은 재실행하지 않았다.

## 온라인 회원등급 안내와 공유 본문 (2026-11-19)

공통 혜택의 신규 가입 10% 할인 쿠폰과 첫 구매 감사 1만원 쿠폰 설명에서 슬래시 뒤 띄어쓰기를 조정했다. 출처는 `src/components/membership/rewards-data.ts`의 `commonBenefits`다.

회원등급 두 경로의 본문은 `src/components/membership/MembershipRewards.tsx` 하나로 통합했다. 개인 요약·진행률·배지와 등급·공통 혜택을 내부 모듈에서 함께 소유한다. 기존 `RewardsContent`는 마이페이지 프레임과 고정 조회 피드백만 담당하고 고객센터 소유자는 로그인 표시 상태만 showSummary로 전달한다. 도메인 표시 fixture는 membership/rewards-data.ts에 모으며 이전 라우트 전용 data 경로는 제거했다. 기본 showSummary=true를 JSDoc·함수 기본값에 명시하며 undefined도 같은 기본 동작이다. 최신 사용자 확정 RUNNER 1장·연1회와 PC/MO 시안 규격을 양쪽 공통 본문에 적용했다. 세부 규격은 [고객센터 시안 기록](support-design.md#온라인-회원등급-안내와-공유-본문-2026-11-19)을 따른다.

출처: [온라인 회원등급 안내 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 현재 사용자 화면 코멘트, 위 working_tree_sources의 작업 트리. Codex 작성·검토, 2026-11-19.

로그인 전후 고정 상태: `/support/member-benefits?preview=logged-out`과 `?preview=logged-in`을 IA213의 별도 STATE 링크로 노출한다. 기본 경로는 셸의 현재 표시 상태를 따르고, 두 preview는 인증 상태를 바꾸지 않은 채 개인 요약 노출만 고정한다. 쿼리는 `useSearchParams`로 읽으며 기존 루트 Suspense 경계를 유지한다.

검증(2026-11-19, Codex): PC1920·MO375에서 두 로그인 경로의 공통 본문이 텍스트·크기·상대 위치·글자/행간/간격 계산값까지 동일함을 확인했다. 로그인 전후 query 4개 조합의 개인 요약 유무·RUNNER 확정 문구·가로 overflow 없음, IA213의 기본 및 로그인 전/후 링크를 확인했다. PC·MO에서 로컬 로그아웃 확인 후 클라이언트 탐색한 기본 고객센터의 개인 요약 숨김과 혜택 유지를 확인했다. 기존 마이페이지 로딩·오류 안내도 확인했다. Pretendard Black 실제 글리프 폰트를 확인했고 영문은 로드된 HOKA 자산을 사용한다(브라우저 내부 폰트명은 점으로 보고됨). 대상 ESLint·Prettier·전체 TypeScript·Panda·소스 그래프·프로덕션 빌드(164개 정적 페이지 생성)를 통과했다. 전체 lint는 실행하지 않았다. 실제 인증/등급 조회 API는 미연결이다.

## 재검수 차이 전체 보정과 고객센터 LNB 높이 통일 (2026-11-19)

사용자 승인으로 바로 위 재대조의 미수정9개 항목을 수정했다. 이전 미수정 목록은 발견 당시 이력이며 현행 계약은 이 항목이 우선한다.

- care/shipping-returns PC탭을16px/24px로 맞추고 선택700·미선택400은 유지했다.
- 배송의 휴일 안내 앞 줄바꿈은 모바일에서만 표시한다. STEP2 괄호 안내도 모바일에서만 줄바꿈하고 절차 소제목 아래gap16px을 적용했다.
- 반품처의 모바일 DOM 읽기 순서를 전화→운영시간→접수처로 맞추며 PC는전화/접수처→운영시간2열을 유지한다. 주소·점심시간14px, 휴일12px과 모바일 제목/정보gap8px을 적용했다. 전화·운영시간500 및 모바일 전용tel링크는 유지한다.
- 반품 주의 하위 목록은li::before 가운데점·16/24px와MO14/21px로 맞추며 내부 배송비 설명의하이픈은 유지한다.
- 모바일 바로가기 제목/설명 간격은 문의·FAQ12px/주문조회2px이다. 세 버튼의 실제 문구는14px/400/18.2px로 지역 소유자의클래스에서만 보정하며 공통Button 기본값은 유지한다.
- 모바일 신발 요약의 문구와가운데점을#000000으로 맞추고 PC#4D4D4D·기존링크·헤더+16px 앵커여백은 유지한다.

후속 사용자 코멘트의LNB 높이 차이는공통SideNavigation support옵션의본문행간상속(1.3/1.5)과선택border2px·Grid stretch가 원인이었다. support aside에서만행간변수를1.5로 고정하고alignSelf=start로자연높이를 유지한다. 선택선은inset shadow로표시하여행높이에 영향을주지 않는다. 다른 appearance와모바일숨김·활성링크·URL은 유지한다.

출처: 사용자 재검수 수정 지시·LNB 화면 코멘트, [고객센터 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 AfterSalesContent.tsx·CareContent.tsx·SupportTabs.tsx·SidebarNavigationLayout.tsx. 서비스API·외부표시데이터계약은변경하지 않았다.

최종 실행 검증: PC viewport1935/client1920과MO390/client375에서5개탭 총10개 상태를직접열어계산값과스크린샷을대조했다. 추가MO375/client360에서도전화링크·순서·카드간격·버튼400/18.2px·검정요약색과가로넘침없음을확인했다. LNB는PC1253px의/support·size-guide·after-sales·care·faq·notices·member-benefits7개경로에서각행46px·행간30px·nav676px·aside750px와동일y좌표를확인했다. MO631에서는support aside가display:none이고PC복귀시같은높이를유지한다. 실제LNB링크이동·관리탭방향키/Enter·앵커top68px도확인했다.

대상ESLint/Prettier·전체TypeScript·Panda·소스그래프·production build(정적페이지164개)·git diff공백검사와OKF미갱신문서없음을확인했다. 마지막hoka-markup-handoff검토에서기존Panda구조·HTML목록·공통옵션기본값·플랫폼/포커스·표시데이터/서비스책임을유지함을확인했다. 공통헤더·모바일플랫폼기준·서비스API는수정하지않았다. 전화앱실행이나운영서버연동은검증하지않았다.

## Typography 선택적 굵기 조합 추가 (2026-11-19)

Typography의 선택적 weight에 PC-MO 조합 400-500, 500-400, 500-600, 500-700, 600-500, 700-500, 900-500, 900-600, 900-700을 추가하고 TypographyWeight를 recipe에서 유도해 내보낸다. 기존 단일 굵기와 inherit은 유지하며 생략·undefined는 선택 variant의 굵기를 따른다. 출처: src/components/common/atoms/Typography.tsx의 스테이징 변경, Codex 검토. 대상 ESLint 통과; 브라우저 실행 검증은 수행하지 않았다.

- 주문·결제 수단의 동그란 아이콘을 제거하고 선택 테두리로 표시하며 PC 6열·모바일 3열 카드 간격과 높이를 시안에 맞췄다. 공통 Radio의 선택과 키보드 동작은 유지한다.

- 공통 secondary 버튼의 기본 배경을 투명하게 바꿨다. hover·active·focus·disabled 상태와 다른 variant의 배경은 유지한다.

- 주문·결제 화면의 기본 배송지 뱃지에 흰색 배경을 적용했다.

- 공통 Badge는 children에 표시할 문구를 받고 variant(기본 filled, outlined, plain), visual(채움형·테두리형은 round 또는 square 필수), Typography tone(기본 primary)으로 표현한다. 배송지는 outlined와 square, 러닝세션은 square에 표시 데이터의 배경·글자색을 사용한다. bg는 Panda ColorToken 전체를 받으며, 러닝세션은 citrus.100과 mossGreen.100을 전달한다.
- 상품 프로모션은 Badge의 plain 스타일로 표시하며 복수 문구의 구분선은 글자색을 따른다. tone은 Typography 톤·Panda 색상 토큰·CSS 색상을 받는다. 러닝세션 사용처에서 web="body4"와 mo="body6"으로 PC 14px·모바일 10px을 지정하고 weight="bold"를 전달한다. 공통 사각 채움 배지 기본값은 body4다. 배지 가이드의 채움형 예시와 복사 코드는 variant="filled"를 명시한다.

- 배지의 최소 높이를 라운드 32px, 사각 29px로 지정하고 공통 줄높이 강제를 제거했다.

- 사각 배지의 웹 줄높이는 Panda의 `_web` 조건으로 1.2를 적용한다.

- 공통 AddressList는 항목 하단 패딩과 항목 사이 간격에 각각 24px을 사용한다. 마이페이지는 제목과 목록 사이에 32px, 주문·결제 모달은 기본 구분선 여백을 사용한다.
- 마이페이지와 주문·결제 모달은 주소 항목에 기본 배송지 또는 일반 배송지 배지를 표시한다.

- 주문·결제 필수 동의의 두 전문보기 링크는 공통 ButtonLink의 link 스타일과 md 크기를 사용한다.

- 주문·결제 웹 주문내역은 제목 22px, 금액 항목명 15px·숫자와 원 단위 16px, 총 결제 항목명 16px·금액 18px, 쿠폰 안내·동의·전문보기·조회하기 14px을 사용한다.

- 주문·결제 주문내역의 웹 총액 위 패딩 20px, 동의란 뒤 간격 28px, 조회 버튼 높이 40px을 반영한다. 모바일은 금액 목록·총액을 각각 좌우 16px·상하 20px로 표시하고, 동의 항목 간격은 16px이다.

- 공통 모달 닫기 버튼과 퍼블리싱 가이드에 [HOKA 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 xmark-large 18px 자산을 적용한다.

## 공통 UI 병합 충돌 해결 (2026-11-19)

Typography는 기존 PC-MO weight 조합과 TypographyWeight를 보존하고 Typography.tone의 확장 색상 타입을 가져와 재노출한다. AddressList는 병합 대상의 항목 간격24px·하단 패딩24px·구분선과 공통 배송지 배지를 유지한다. 자동 생성 의존 그래프는 재생성하되 Git 추적 해제를 유지한다. 출처: 병합 양쪽 Typography.tsx·Typography.tone.ts·AddressList.tsx 및 생성 스크립트. Codex가 충돌 구문 부재, 대상 ESLint/Prettier, 전체 TypeScript, form-controls48개 통과를 확인했다. 브라우저 시각 검증은 수행하지 않았다.

## 스테이징 굵기 반영 (2026-11-19)

스테이징된 장바구니 상품명700-500·품절 Bold, 결제수단/전문보기 Medium, 가입 안내/동의 Medium, 마이페이지·사이드바·Home 경로·점검 라벨 및 헤더/푸터 굵기를 반영한다. AmountRow는 labelWeight 우선, 미지정 기본700-400·emphasizeLabel이면700-500을 사용하며 Typography에700-400을 추가한다. ProductCard는 identity/promotion Medium 선택 옵션을 추가하고 기존 기본값을 유지한다. cartMedium 관련 미스테이징 변경은 포함하지 않는다. 출처: 이번 커밋의 src 스테이징 내용. ProductCard 스테이징의 누락된 닫는 괄호 두 곳을 보완했다. 브라우저 시각 검증은 수행하지 않았다.

## 마이페이지 굵기 반영 (2026-11-19)

스테이징된 CouponManagement 상세보기와 RunningSessionEntriesContent 상태/장소/거리 문구를 Medium으로 조정했다. ProfileContent의 항목명은500-600, 탈퇴 안내와 수신 라벨은500-400을 사용하고 회원정보 수정 버튼은 기본 문구 표현을 따른다. MembershipRewards의 등급 조건·혜택 제목·고객명은 Medium, 혜택 본문 제목과 구매금액 라벨은500-400을 사용한다. 출처: 이번 커밋의 위4개 소스 인덱스. 실행 화면 검증은 수행하지 않았다.

## 로그인·고객센터 굵기 반영 (2026-11-20)

스테이징된 LoginContent 계정찾기, SupportContacts의 TEL·운영시간·평일, FaqContent 질문, InquiryListContent 상태 배지, OrderProductSummary 구매 문구를 Medium으로 선택한다. FAQ 검색 버튼은 Bold이며 기존 강제 Regular 스타일을 제거한다. SidebarNavigationGroup 항목 타입에 선택적 labelWeight를 추가하되 이번 스테이징에는 실제 메뉴 굵기 연결 구현이 포함되지 않는다. 출처: 위6개 소스의 Git 인덱스. 브라우저 검증은 수행하지 않았다.

## 반응형 굵기와 탭 고정 정책 반영 (2026-11-20)

이번 스테이징은 주문 상세900-700/500-400, 문의 작성 정보/주문상품 상태·공지 제목·관리 안내 Medium, 검색900-500과 푸터 굵기를 반영한다. SupportTabs는 모든 variant/플랫폼에서 선택700·미선택400이며 data-active가 소유한다. Typography 가이드에 미지정·undefined·기존값과 조합 예제를 추가한다. AGENTS와 품질 지침의 탭 고정 규칙을 함께 반영한다. 출처: 이번 커밋의 Git 인덱스. 과거 font-weight-modes의 검증은 작성 당시 이력이며 이번 커밋에서 브라우저 검증을 재수행한 것은 아니다.

## 상품 카드와 주문 안내 굵기 반영 (2026-11-20)

ProductCard의 cartMedium 선택 옵션과 기본false, 장바구니/주문완료 추천 identity Medium·관심상품 identity/promotion/cart Medium을 연결한다. 주문 상세의 모바일 주문 문구·상태·결제예정금액과 안내를 Medium으로 표시하며 상태는600-500을 사용한다. 고객센터 바로가기 설명은Medium, 사이즈 가이드의 PC 선택값·해당 모바일 공통값과 신발 표 라벨을Medium으로 표시하고 제목900-700을 적용한다. 출처: 이번 커밋의 Git 인덱스. 생략 시 ProductCard의 기존 기본 표시를 유지하며 브라우저 검증은 수행하지 않았다.

## 로그인·약관 포맷 정리 (2026-11-20)

LoginContent 제목의 들여쓰기와 약관 페이지 tabs 객체 줄바꿈만 정리했다. 렌더링·굵기·경로·상태·서비스 계약은 변경하지 않는다. 출처: 두 소스의 스테이징 diff. 동작 변경이 없어 실행 화면 검증은 수행하지 않았다.

## 화면별 글자 굵기 보정 (2026-11-20)

Typography에 PC700/MO600 조합을 추가하고 가이드에 표시한다. Breadcrumb는500, 구매금액·문의 주의사항은500, 인증 정보는PC700/MO600, 시스템 안내 제목은900을 사용한다. 상품 옵션 모달의 productName 슬롯에서 고정500을 제거해 기존 호출부 굵기를 적용한다. 날짜 선택과 FAQ의400은 해당 라벨 소유자에서 적용한다. 출처: `src/components/common/atoms/Typography.tsx`, `src/components/common/layouts/ModalDialog.recipe.tsx`, `src/components/common/molecules/Breadcrumb.tsx`, `src/components/common/molecules/DateRangeSearch.tsx`, `src/components/common/organisms/SystemStatusPage.tsx`, `src/components/membership/MembershipRewards.tsx`, `src/components/phone-verification/PhoneVerificationContent.tsx`, `src/components/support/InquiryCautions.tsx`.

## 모바일 검색결과 검색창 복원 (2026-11-20)

첨부된 검색결과·빈 결과 시안을 기준으로 ProductListingPage의 SearchListingLayout에 모바일 전용 SearchField를 배치했다. 검색창 높이56px·좌우16px·상단32px, 입력 영역 하단16px와 결과 영역 상단16px, 결과 제목과 목록 간격16px을 사용한다. 상품은 기존2열·가로8px 간격과 표시 fixture를 유지한다. PC 검색 레이아웃과 상품 목록은 변경하지 않았다. 홍보 배너는 기존 공통 표시 정책을 유지하므로 첨부 이미지와 상단 높이가 다르다.

출처: 사용자 첨부 검색결과/빈 결과 이미지와 [디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/). 최신 구조화 조회는 제한되어 첨부 이미지와 기존 SearchField 규격으로 반영했다. 폰트 굵기 모드는 새로 확인하지 않았고 기존 Typography와 EmptyState의 확정 규칙을 유지했다.

검증: 375×812 브라우저에서 검색창·2열 목록·필터 시트 열기와 Escape 조작, Enter 제출 후 q/결과 제목 변경, 빈 결과 직접 URL의 G45678 입력과 가로 넘침 없음을 확인했다. 1440px에서 모바일 검색창 미표시와 기존 결과 제목을 확인했다. 실제 상품 API는 미연결이다. 작업 트리 출처: src/components/catalog/ProductListingPage.tsx.

검사 결과: 변경 TSX ESLint·Prettier, 전체 TypeScript, Panda 생성 및 Next.js 프로덕션 빌드를 통과했다. 최종 마크업 인계 점검에서 기존 컴포넌트 소유권·검색 초안 경계·공통 플랫폼 규칙을 유지했으며 서비스 요청은 추가하지 않았다.

## 검색결과 PC 필터 고정 복구 (2026-11-20)

ProductListingContent의 sticky top·maxH가 ContentLayout에서만 제공하는 --content-layout-header-height를 참조해 검색결과에서는 auto·none으로 무효화되었다. 두 계산에 0px fallback을 추가했다. 상품목록은 기존 측정 헤더 높이를 계속 사용한다. 작업 트리 출처: src/components/catalog/ProductListingPage.tsx.

검증: 1176×1251 검색결과에서 수정 전 top auto/maxHeight none, 수정 후 top88px/maxHeight1163px을 확인했다. 페이지300px 스크롤 후 필터 top88px 유지와 필터 내부 scrollTop200을 확인했다. 결과가 짧으면 기존 sticky 부모 영역의 끝에서 해제된다. 상품목록은 기존 측정값 top241.594px/maxHeight1009.41px을 유지했고375px 모바일은 필터 버튼1개와 가로 넘침 없음을 확인했다. Panda 생성·변경 파일 ESLint·전체 TypeScript 검사를 통과했다.

## 상품 상세 사이즈 가이드 세로 표와 측정 안내 (2026-11-20)

신발은 PC640px, 의류는 기존768px 팝업을 사용한다. sizeGuide recipe의 최대 폭은 --modal-size-guide-width로 신발만640px을 지정하며 생략 기본값768px은 유지한다. 제목은 PC24px/900·모바일20px/700이다. 표는100%폭·4열(신발)/5열(의류), 행 높이PC52px/모바일46px과 #E9EAEB 테두리·#F5F5F7 헤더/짝수행을 사용한다. 의류의 측정 이미지/설명과 Fit Guide카드는 PC2열·모바일1열이며 측정 이미지는 원본 비율로 표시한다. 신발 단위 전환은 발길이만 바꾸고 한국mm·남녀US는 유지한다.

브라우저 확인: 신발640px 팝업17행과4개 열, inch 첫행8.66/220/4/5,375px 시트와 닫기 후 트리거 포커스 복귀를 확인했다. 여성 의류의5열6행과 cm/inch 전환, 측정 안내·Fit Guide5개 DOM,375px 가로 넘침 없음·20px/700 제목, Escape닫기와 포커스 복귀를 확인했다. 남성/공용 의류는 검증 중 기존 의류 fixture의 성별만 각각 교체해 실제 모달을 PC1440×1100·모바일375×812에서 열었다. 네 상태 모두 이미지 전체·측정선1/2/3과 가로 넘침 없음을 스크린샷으로 확인했다. PC332.5×249.375px·모바일313×234.75px으로4:3 원본 비율을 유지했다. 검증 후 fixture는 바이트 단위로 원래 여성 데이터에 복원했다. 남성 측정 이미지는 사용자가 제공한 public/images/size-guide/tops-men.png(344×258)에 연결했다. 2026-11-20 브라우저의 Next Image 경로에서 정상 decode를 확인했고 원본 비율을 유지해 측정선 잘림을 방지했다. 남성/공용 의류 모달 PC·모바일 실행 확인을 완료했다. 여성은 기존 tops-women.png를 사용한다. 폰트 모드는 새로 확인하지 못했으므로 관측 숫자를 모드 확인으로 기록하지 않는다.

출처: 사용자 첨부 신발·의류 팝업 이미지와 [디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/). 작업 트리 출처: src/app/products/[id]/_components/ProductDetailContent.tsx, src/components/common/layouts/ModalDialog.recipe.tsx.

검사: 변경 TSX/recipe ESLint·Prettier, 전체 TypeScript, Panda 생성과 Next.js 프로덕션 빌드를 통과했다. 마크업 인계 점검에서 기존 소유권·단위 상태·모달 키보드/포커스 경계를 유지했으며 서비스 요청이나 새 preview 경로는 추가하지 않았다.

## 상품 상세 공유하기 팝업 (2026-11-20)

[상품 공유 설계서](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 카카오톡·URL 복사하기 2열 구성을 반영했습니다. 사용자 지시에 따라 모달 외형은 기존 selection·bottomSheet 가이드를 재사용합니다. 설계서의 회색 이미지 자리표시자는 기존 kakao·copy-regular 아이콘으로 대체하고, 버튼 최소 높이123px·간격12px·테두리1px·반경8px·라벨16px/700으로 구성했습니다. 설계서 라벨은 Pretendard Bold18px/700이며, 모달 제목과 닫기는 기존 가이드 값을 사용합니다.

기존 모바일 공유 클릭의 복사/토스트는 URL 복사하기로 이동했습니다. 현재 상품 ID의 기본 상세 URL을 복사하며 preview 주소는 복사하지 않습니다. clipboard 완료 전 성공을 표시하지 않고 pending 중 버튼을 비활성화합니다. 실패 안내 후 팝업을 유지해 재시도할 수 있습니다. 카카오톡은 표시 전용이며 SDK·외부 전송은 미연결입니다. 연결 책임은 상세 헤더 근처의 `[ 개발팀 바인딩 ]` 주석을 따릅니다.

검증: PC1440px·모바일390px 스크린샷, 모바일 열기·닫기·Escape 및 트리거 포커스 복귀, 실제 복사 성공, 일시적인 브라우저 clipboard 대체를 통한 pending·실패·재시도 성공, 직접 상태 URL·새로고침과 IA 상태명 검색·링크 노출을 확인했습니다. 변경 파일 ESLint, TypeScript, Panda 생성, source graph 생성, Next 프로덕션 빌드 통과. 전체 lint는 비대상 `tests/wh-file-summary.test.mjs`의 URL/Request/Response no-undef8건으로 실패했습니다. 공용 모달 스타일·플랫폼 정책은 이번 변경에서 수정하지 않았습니다.

출처: 위 설계서, `src/app/products/[id]/_components/ProductDetailContent.tsx`와 `src/app/products/[id]/productDetailPreviews.ts`의 작업 트리. 기존 신뢰·출처 메타데이터는 유지합니다. 기록: codex/gpt-6, 2026-11-20.

## 상품 상세 발볼 품절 표시 (2026-11-26)

상세 `ProductWidthSelector`는 `soldOutOptions`에 포함된 발볼을 같은 너비의 칸에 남겨두고 비활성화한다. 발볼 품절 스타일은 배경 #E9EAEB, 라벨 #B3B3B3, The Future HOKA Medium 14px와 PC 44px·모바일 40px 높이를 적용한다. 보조 기술에는 발볼 이름과 품절 상태를 함께 전달한다. 출처는 `ProductWidthSelector.tsx` 작업 트리와 [Width Selector Button 시안](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0)이다.

PC 1440px 및 모바일 390px에서 2·3개 상태의 균등 너비, 품절 계산 스타일, 클릭 차단, 3개 상태의 방향키 건너뛰기와 기존 전체 품절 화면의 발볼 선택 상태를 확인했다. IA에서 두 링크가 표시되는 것을 확인했다. TypeScript, 변경 파일 ESLint 및 소스 그래프 생성을 통과했다. 관련 테스트 19개 중 18개가 통과했고 기존 고객센터 첨부파일 미리보기의 소스 연결 검사 1개가 실패했다.

## 상품 상세 발볼 선택 옵션 수와 pill 표시 (2026-11-20)

사용자 제공2/3개 옵션 시안과 단일 옵션 비노출 지시에 따라 detail 발볼 선택기를 수정했다.2/3개는 동일 너비 분할·#E9EAEB 배경·2px 안쪽 여백·검정 선택 pill을 사용한다. 높이는 PC48px/모바일44px, 라벨은 PC16px/모바일14px이며 첨부 이미지 기준 선택Regular400·미선택Medium500으로 구현했다. Figma 조회 제한으로 원본 굵기 모드는 미확인이다. 옵션1개 이하이면 detail에서 null을 반환하며 값 변경 이벤트를 만들지 않는다. 기존 부모의 발볼값·사이즈 연결을 유지한다. appearance 생략 기본detail과 명시cart의 기존 표현·disabled·포커스 처리는 유지한다.

검증:1440px/375px에서3개 옵션 균등 분할·높이48/44px·글자16/14px·선택400/미선택500과 Wide 전환을 확인했다.2개 옵션은 검증용으로 전달 배열만 임시 제한해 PC199.984/200px·모바일162/162px 분할과 선택 전환을 확인하고 컴포넌트를 원본 바이트로 복원했다.1개 상품은 모바일에서 발볼 그룹 미표시·사이즈 그룹 유지를 확인했다.2개 상태 스크린샷은 브라우저 캡처 타임아웃으로 확보하지 못했으며 계산 스타일·DOM·선택 동작만 검증했다. Panda 생성·대상ESLint·전체TypeScript 검사를 통과했다. 마크업 인계 점검으로 기존 상태/콜백 소유권과 비대상cart 분기 보존을 확인했다.

출처: 사용자 첨부 발볼 선택 이미지와 [디자인 파일](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/). 작업 트리 출처: src/components/common/molecules/ProductOptionSelectors/ProductWidthSelector.tsx.

## 장바구니 단일 발볼 선택기 (2026-11-20)

장바구니 옵션 변경 팝업은 발볼이1개여도 선택기를 유지한다. modalProductOptionRecipe의 고정3열을 자동 열 균등 분할로 변경해1개는 안쪽 너비 전체,2/3개는 같은 너비를 차지한다. 상품상세 detail의1개 비노출 규칙은 유지한다.

검증: 실제 cart/preview-options에서 전달 fixture만 임시로 단일 Regular로 바꾸어 PC1440px·모바일375px 모두 표시를 확인했다. 그룹/옵션 너비는576/572px·248/244px이며 차이4px은 양쪽2px 패딩이다. fixture를 원본으로 복원한 후3개 동일 너비 표시를 확인했다. Panda 생성·대상 ESLint·전체 TypeScript 검사를 통과했다. 서비스 연결과 선택 상태 소유권은 변경하지 않았다.

출처: 사용자 장바구니 옵션 팝업 지시와 src/components/common/layouts/ModalDialog.recipe.tsx 작업 트리.

## 장바구니 옵션 팝업 타이포 보정 (2026-11-20)

사용자 승인된 시각 보정으로 상품명 PC16px/MO14px·500, 색상명14px/400, 발볼 선택400·미선택500으로 맞췄다. 색상과 사이즈 column-gap8px은 유지한다. 컬러 접두어와 표시명 앞 괄호 숫자 코드를 화면에서 생략하며 실제 선택 식별 문자열은 보존한다. 1개 발볼 유지·전체 너비 규칙은 바꾸지 않았다. 원본 굵기 모드는 조회 제한으로 미확인이며 위 값은 시각 비교 후 승인된 보정값이다.

검증: 신발·의류 팝업 PC1920/MO375 실제 계산값에서 상품명16/14px·500, Black 색상명400, 신발 선택Regular400·미선택500 및 두 그리드8px을 확인했다. 의류는 발볼 미표시를 유지했다. 대상 ESLint·TypeScript·Panda·프로덕션 빌드 통과. 인계 점검에서 기존 선택 상태·미연결 저장과 공통 모달 소유권을 유지했다. 작업 트리 출처: src/app/cart/_components/CartDialogs.tsx, src/components/common/layouts/ModalDialog.recipe.tsx.

## 멤버십 쿠폰 지급 주기 문구 수정 (2026-11-20)

공유 표시 데이터 `src/components/membership/rewards-data.ts`에서 ELITE·ATHLETE·RUNNER 할인 쿠폰 지급 주기를 분기별 1회로 수정했다. ELITE 무료 반품 쿠폰 3장과 ATHLETE 2장은 연 1회 지급으로 표시하며 RUNNER 가입 조건은 회원 가입 즉시로 안내한다. 화면 구조와 서비스 계약 변경 없이 공유 등급 안내 문구만 변경한다. 출처: 해당 파일의 작업 트리. 검토: Git diff로 변경 문구 6건을 확인했으며 화면 실행 검증은 수행하지 않았다.

## 공유 팝업 공통 버튼 적용 (2026-11-20)

사용자 첨부 디자인과 후속 브라우저 코멘트에 따라 상품 상세 공유 팝업을 2열·간격8px의 공통 버튼으로 변경했다. 카카오톡은 `Button social={{ provider: 'kakao' }}`, URL 복사는 `Button variant="secondary" iconLeft="link-regular"`를 사용하며 페이지별 버튼 CSS를 제거했다. 기본 높이48px·카카오 배경 #FAE100·secondary 1px 테두리와 공통 라벨·아이콘 순서·상태 스타일을 따른다. 링크 도형은 공통 Icon 자산으로 등록했다. 이전 사각 세로형 버튼 및 이 작업 중 시도한 높이44px·개별 색상 override를 대체한다.

기존 `/products/pdp-preview/share`, IA 연결, 모달·포커스 소유권과 상품 URL 생성은 유지한다. 복사 pending은 공통 `loading`으로 전달해 disabled와 aria-busy를 적용하며 성공·실패 토스트와 재시도 처리를 유지한다. 카카오톡 SDK는 미연결이다. 출처: 사용자 첨부 이미지와 코멘트, [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP), `src/app/products/[id]/_components/ProductDetailContent.tsx`, `src/components/common/atoms/Icon.assets.ts`, `public/images/icon/link-regular.svg` 작업 트리. Figma 원본 수치·굵기 모드는 조회 제한으로 미확인이다.

검증: PC 계산 스타일·모바일390px의 버튼168×48px·overflow 없음·URL 복사 성공 토스트와 스크린샷을 확인했다. 변경 파일 ESLint·타입 검사·Panda 생성은 통과했다. 기록: codex/gpt-6.

## 화면 문구 맞춤법과 띄어쓰기 (2026-11-23)

관심 상품 표기를 화면·접근성 라벨·가이드·IA 기록에 맞췄으며 멤버십 안내의 구매 시·이번 달 띄어쓰기를 수정했다. 생성 이력 JSON의 줄바꿈 정리도 사용자 지시에 따라 함께 포함한다. 서비스 계약·라우트·상태 동작은 변경하지 않았다.

출처: `src/components/common/atoms/Wishlist.tsx`, `src/components/common/molecules/ProductCard/ProductCard.tsx`, `src/components/membership/MembershipRewards.tsx`, `src/components/membership/rewards-data.ts`의 작업 트리. Git diff로 문구 변경을 검토했다. 브라우저 실행 검증은 수행하지 않았다. 기록: codex/gpt-6, 2026-11-23T04:45:34.967867+00:00.

## FAQ 탭과 상품 공유 UI 병합 기록 (2026-11-23)

- 공통 `FilterTabs`는 모바일에서 탭이 가로로 넘칠 때 선택한 항목을 가운데 방향으로 스크롤한다. 움직임 줄이기 설정에서는 즉시 이동하며 FAQ도 같은 동작을 사용한다.

- 상품 상세의 카카오톡 공유 버튼은 공통 Button의 `iconLeft`로 왼쪽에 아이콘을 표시한다. 소셜 버튼은 `iconLeft`를 지정하면 오른쪽 기본 아이콘을 대신한다.

- 상품 상세 공유 모달의 URL 복사 버튼은 피그마에서 내보낸 18px 링크 아이콘 `link-simple`을 사용한다.

- 퍼블리싱 가이드 아이콘 탭에 `link-simple` 18px 미리보기와 복사 코드를 추가한다.

- 모바일 상품 상세의 컬러 썸네일 목록은 가로로 넘칠 때 선택한 썸네일을 가운데 방향으로 이동한다. FAQ 필터 탭과 공통 스크롤 계산을 사용한다.

- 상품 상세에서 선택한 옵션의 삭제 버튼은 공통 `xmark-regular` 아이콘을 18px로 표시한다.

## 폼 placeholder 제거 (2026-11-24)

TextFormField/TextInput, SearchField, DateRangeSearch와 각 화면의 검색·주소·이메일 입력에서 placeholder 표시를 제거했다. Dropdown은 별도 안내 문구 prop을 제거하고 미선택 필드는 기존 label과 빈 값으로 표시한다. 정렬은 선택 전 `정렬` 동작 라벨을 표시하며, 선택된 옵션은 그대로 표시한다. 필드 label·aria-label·오류·hint·비밀번호 보기·선택 조작과 값 소유권은 유지한다. 퍼블리싱 가이드의 미리보기와 복사 예시도 같은 정책을 반영했다.

출처: `src/app`의 변경된 폼 화면, `src/components/common/atoms/{Dropdown,TextInput}.tsx`, `src/components/common/molecules/{SearchField,DateRangeSearch}.tsx`, `src/components/common/organisms/{Address/AddressFields,EmailAddressFields}.tsx`, `src/components/phone-verification/PhoneVerificationContent.tsx`, `src/components/catalog/ProductListingPage.tsx`의 작업 트리. 기록: codex/gpt-6, 2026-11-24.

- 상품 상세의 문의하기 버튼은 기존 1:1 문의 입력 컴포넌트를 재사용하는 상품 문의 모달을 연다. 데스크탑은 중앙 모달, 모바일은 전체 화면을 사용한다. 고객 정보와 파일 첨부 영역은 1:1 문의 화면에서만 사용한다. 상품 유형이 고정되며 비밀글을 선택할 수 있다. 등록 요청은 미연결이다.

- 상품 문의 모달의 유의사항에 부적절한 게시글 금지와 개인정보 포함 시 비밀글 문의 안내를 표시한다.

## 상품 상세 헤더 타이포와 간격 실측 (2026-11-26)

상세 `ProductIdentity`에서 뱃지·상품명 간격은 PC 20px·모바일 16px, 상품명·가격 간격은 양쪽 20px다. 뱃지는 PC 14px·모바일 12px를 쓰며 굵기 500, 행간 18.2px, 복수 뱃지 간격 8px·6px를 적용한다. 영문 상품명은 HOKA Black 32px·28px와 행간 30.72px다. 한글 상품명은 Pretendard Black 28px와 PC 33.6px·모바일 30.72px 행간을 사용한다. 판매가 숫자는 HOKA Medium 18px·16px와 행간 20.8px, 원 단위는 Pretendard Bold 18px·16px와 행간 130%다. 출처는 `ProductCard.tsx` 작업 트리와 [HOKA 상품 상세 Header Container PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이다.

PC 1440px와 모바일 375px에서 기본·의류·할인가 상세의 계산 타이포, 간격, 성별·활동 문구 비노출과 상품 목록 카드의 렌더링을 확인했다. TypeScript, 변경 파일 ESLint·Prettier를 통과했다.

## 상품 상세 Tech Specs 툴팁 스타일 (2026-11-26)

`HelpTooltip`에서 `variant`를 생략하거나 `undefined`로 전달하면 `standard`의 가운데 정렬과 17×8px 화살표를 적용한다. 기술 지표 안내는 `description`을 선택해 흰 배경, 4px 모서리, 12px 안쪽 여백, 왼쪽 정렬, Pretendard Regular 12px·행간 18px, 34×8px 화살표와 `0 4px 16px rgba(0, 0, 0, 0.16)` 그림자를 적용한다. 출처는 `HelpTips.tsx`, `ProductDetailContent.tsx`, `productDetailPresentation.ts` 작업 트리와 [HOKA 상품 상세 Tooltip Info Container 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이다.

2026-12-30 사용자 요청에 따라 [설명형 툴팁](../../src/components/common/molecules/HelpTips.tsx)의 `maxWidth`에 `'fit-content'`를 허용한다. 숫자는 픽셀 너비로 적용하고 생략하거나 `undefined`를 전달하면 기존 375px를 사용한다. 최대 너비는 화면에서 좌우 16px씩을 뺀 값이다. [상품 상세 표시 데이터](../../src/app/products/%5Bid%5D/productDetailPresentation.ts)에서 무게는 내용에 맞추고 힐투토 드롭은 기본 너비를 사용한다. 쿠셔닝·안정성·반발력은 각각 375·374·375px를 유지한다.

로컬 Chrome에서 [힐투토 드롭 안내](routing.md#상품-상세-tech-specs-툴팁-문구-2026-12-30)의 너비는 PC 1249px에서 375px였다. 모바일 390·375·320px에서는 각각 358·343·288px였다. 무게 툴팁은 PC 1249px와 모바일 320px 모두 약 202px 너비에 세 줄을 유지했다.

Codex는 PC 1440px의 마우스 올리기와 모바일 375px의 탭으로 다섯 툴팁을 열어 폭·패딩·글자 크기·정렬·그림자·화살표와 Escape 닫기를 확인했다. 모바일에서 긴 툴팁 세 개의 폭은 343px다. 가이드의 기본 툴팁을 포커스로 열어 가운데 정렬과 17px 화살표를 확인했고 기본 토글팁 열기·닫기도 확인했다. TypeScript, 변경 파일 ESLint·Prettier와 상품 상세 표시 데이터 테스트 3개를 통과했다.

## 상품 상세 Tech Specs 타이포 보정 (2026-11-24)

[Tech Specs 툴팁 문구와 PC·모바일 검증](routing.md#클리프톤-상품-상세-기술-지표-도움말-2026-11-26)을 참고한다.

[상품 상세 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC·모바일 Tech Specs를 대조해 기존 body3/body5 일괄 사용을 해당 영역의 표현으로 보정했다. `ProductDetailContent.tsx`의 기존 목록·제목 소유권과 DescriptionList/ContentSection/Tooltip을 유지하며 공통 Typography 기본값은 바꾸지 않는다.

| 텍스트               | PC             | 모바일         | 굵기·폰트               |
| -------------------- | -------------- | -------------- | ----------------------- |
| Tech Specs           | 28px / 30.72px | 22px / 30.72px | HOKA Black900           |
| 무게                 | 16px / 18.2px  | 18px / 18.2px  | Pretendard ExtraBold800 |
| Heel-to-Toe Drop     | 15px / 18.2px  | 18px / 22px    | HOKA Bold700            |
| 무게·드롭 수치       | 20px / 18.2px  | 18px / 18.2px  | HOKA Regular400         |
| 쿠셔닝·안정성·반발력 | 20px / 30px    | 20px / 30px    | Pretendard ExtraBold800 |
| 하단 척도 라벨       | 16px / 24px    | 13px / 19.5px  | Pretendard Regular400   |

표의 값은 크기/행간이며, 별도 굵기 변수 모드는 추출되지 않았다. 확인한 fontStyle ExtraBold/800·Bold/700·Regular/400·Black/900은 서로 일치한다. 기술 척도가 있는 기존 표현에만 private 목록의 optional `technical` 표시 옵션을 사용하며 기본false는 기존 일반 속성 목록을 보존한다. 서비스 데이터·수치·척도 레벨과 바인딩·요청 동작은 변경하지 않는다.

검증: PC1600·모바일553/375의 계산 스타일과 스크린샷, 모바일 가로 overflow 없음을 확인했다. 국문 제목·무게에 실제 Pretendard-ExtraBold가 사용됨을 확인했다. 숫자의 custom font 내부 이름은 `.`으로 반환되며 기존 hoka 등록과 Regular400 계산 스타일을 확인했다. 일반 shoe-2 PC 속성 목록의 16px/항목명700·값400 유지와 모바일의 기존 Tech Specs 미표시를 확인했다. 변경 파일 ESLint·TypeScript·Panda 생성이 통과했다. Next 전체 빌드는 실행하지 않았다.

출처: 사용자 제공 PC·모바일 디자인, `src/app/products/[id]/_components/ProductDetailContent.tsx` 작업 트리. 기록: codex/gpt-6. 기존 provenance와 draft 상태를 유지한다.

## 관심상품 표기 복원 (2026-11-24)

`4b569dc3`에서 띄어 쓴 관심상품 표기를 사용자 요청에 따라 화면·접근성 라벨·가이드·IA 데이터와 생성 이력에서 `관심상품`으로 복원했다. 해당 커밋 이전부터 띄어 쓴 안내 문장과 다른 맞춤법 수정은 유지한다. 라우트·상태·서비스 계약은 바꾸지 않는다.

출처: 해당 커밋과 관련 src 파일의 작업 트리. 문자열별 복원 개수를 원본 커밋과 대조했다. 브라우저 실행 검증은 수행하지 않았다. 기록: codex/gpt-6.

## 관심상품 카드 색상 개수 표시 (2026-11-26)

현재 관심상품과 최근 본 상품은 공통 ProductCard의 colors 옵션으로 색상 이미지 캐러셀을 표시한다. PC는 이전·다음 버튼으로, 모바일은 가로 스크롤로 탐색한다.

출처는 사용자 브라우저 코멘트, 후속 요청, `src/app/mypage/_components/MyPageProductHistory.tsx` 작업 트리다. 로컬 서버 응답에서 최근 본 상품 카드 6개에 `6 Colors` 문구, 관심상품 카드 6개에 색상 캐러셀이 렌더되는 것을 확인했다.

## 카카오톡 알림톡 수신 항목 복원 (2026-11-26)

`ff75a9c1`의 비노출 변경을 되돌려 회원가입 부가정보와 수신 확인 모달, 마이페이지 회원정보 조회·편집, 퍼블리싱 가이드의 회원정보 예시에서 `카카오톡 알림톡 수신` 항목을 다시 표시한다. 회원가입 양식과 회원정보 편집은 기존 카카오톡 수신 상태와 변경 콜백을 사용한다.

출처는 사용자 복원 요청, `ff75a9c1`의 변경 내역과 `src/app/signup/information/_components/RegistrationContent.tsx`, `src/app/mypage/profile/_components/ProfileContent.tsx`, `src/app/publishing-guide/_components/descriptionListExamples.tsx`의 작업 트리다.

Codex는 로컬 Next.js 서버에서 [관련 경로](routing.md#카카오톡-알림톡-수신-항목-표시-2026-11-26) 5개의 HTTP 200 응답과 HTML의 수신 항목 문구를 확인했다. TypeScript와 변경 소스 ESLint를 통과했다.

## 주요 PC 화면 제목의 Bold 적용 (2026-11-27)

일반 화면의 PC 주 제목과 관련 섹션 제목은 기존 Heading 번호의 Bold 700을 사용한다. `h4B`, `h8B`, `h10B`에서 각각 같은 크기·행간·글꼴의 `h4`, `h8`, `h10`으로 바꿨다. `SidebarNavigationLayout`의 고객센터 모드 제목은 `h8`, `AccountPageLayout`의 제목은 PC `h8`을 사용한다. 마케팅용 Display, 화면별로 확정된 Black 제목과 EmptyState 규칙은 유지한다. 출처는 사용자 브라우저 코멘트와 두 공통 프레임 및 화면별 호출부의 작업 트리다.

검증은 로컬 Chromium의 PC 1300px·모바일 390px에서 수행했다. 고객센터와 주문/결제의 코멘트 8곳이 PC에서 700인 것을 확인했다. 최초 PC 반영 시 모바일 고객센터 제목은 28px/900, 주문/결제 주 제목은 22px/900과 섹션 제목은 20px/700이었다. 장바구니 및 주문·취소·반품 상세의 변경 소제목을 함께 확인했다. 변경 TSX의 ESLint·Prettier와 전체 TypeScript 검사를 통과했다.

후속 보정으로 모바일 Heading의 `h5B`, `h6B`, `h7B` 사용처를 같은 크기의 `h5`, `h6`, `h7`로 바꿨다. 고객센터·주문/결제·장바구니·계정 제목, 마이페이지 주문·취소·반품 제목과 배송 안내 소제목에 적용한다. 모바일 `SUPPORT` 사이드바는 숨김을 유지한다. 로컬 Chromium 390px에서 고객센터 메인 제목 28px·연락처 카드 제목 22px, 주문/결제 주 제목 22px·섹션 제목 20px가 모두 700으로 표시됨을 확인했다. 두 화면의 PC 1300px 제목 굵기와 크기도 확인했다.

## Display·Heading·Body 타이포그래피 이관 (2026-11-25)

2026-11-27 화면별 제목 변경은 [주요 PC 화면 제목의 Bold 적용](#주요-pc-화면-제목의-bold-적용-2026-11-27)에 기록한다.

사용자가 제공한 [HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0) 변수·로컬 Text Style 추출본을 구현 기준으로 사용한다. `src/styles/typography.ts`는 패밀리 2개·굵기 6개·계열별 크기 27개와 한글 89개·영문 71개 조합을 정의한다. 같은 px도 Display·Heading·Body의 크기 토큰을 분리한다. `Typography`의 기본 variant는 생략할 수 있고, 스타일을 적용할 때 `d1`, `h1B`, `b4M`처럼 사용한다. `web`은 Wide, `mo`는 Compact를 선택한다. H9·H10은 Wide 전용이므로 모바일과 함께 표시하는 화면에서는 Compact 값을 명시한다.

| 계열           | Wide(px)                               | Compact(px)                    | 굵기                                     |
| -------------- | -------------------------------------- | ------------------------------ | ---------------------------------------- |
| Display D1–D4  | 84, 72, 58, 50                         | 50, 44, 42, 40                 | Black 900                                |
| Heading H1–H10 | 44, 42, 40, 36, 34, 32, 30, 28, 24, 22 | 36, 34, 32, 30, 28, 24, 22, 20 | 기본 Bold 700 / B Black 900              |
| Body B1–B9     | 24, 20, 18, 16, 15, 14, 13, 12, 10     | 공통                           | 기본 400 / M 500 / S 600 / B 700 / E 800 |

Pretendard의 행간은 Display·Heading 1.2, Body 1.5이며 자간은 -0.02em이다. The Future HOKA는 Display·Heading 1, Body 1.5, 자간 0을 적용한다. 영문 폰트 face는 400·500·700·900이고 영문 Body 600·800은 같은 크기의 700으로 이관한다. 고객사 스타일, CTA·캡션·일반 링크는 공통 계열에 편입하고 링크의 밑줄은 표시 옵션으로 유지한다. 상태에 따라 굵기가 바뀌는 공용 UI는 기존 선택 계약을 유지하면서 실제 등록 조합을 선택한다.

같은 역할과 플랫폼에서 크기·굵기가 가장 가까운 조합을 적용한다. 예를 들어 22px Black 제목은 Wide H10B, Compact H7B다. 기존 Wide 20px 제목은 H10으로 옮겨 22px이 된다. 기존 16px Medium CTA는 Body B4M으로 이관해 행간을 1.5로 적용한다. 16px Body의 고정 `500-700`은 `web="b4M" mo="b4B"`로 이관한다. EmptyState의 사용자 확정 제목, SupportTabs 상태 굵기 및 Button.loadMore 400은 해당 계약을 따른다.

2026-11-25 Codex는 퍼블리싱 가이드에서 Wide·Compact를 전환해 160개 예시의 크기·굵기·행간·자간을 대조했다. 1440px·390px과 1024/1025px 경계에서 가이드의 고정 플랫폼과 SupportTabs 굵기를 확인했다. 한글 실제 글리프는 Pretendard Black·Bold·SemiBold, 영문 검증 표본은 The Future HOKA Black·Medium WOFF2와 대조했다. Heading의 700·900 나란히 표시와 900 예시 클릭 시 H1B 코드 복사도 확인했다. 장바구니 빈 제목은 PC 22px/900과 MO 20px/700, 공지사항 더보기는 두 플랫폼 모두 400이었다. 주문서 총 결제 금액 라벨의 반응형 조합은 PC 16px/700과 MO 14px/500이었다. Panda 생성, TypeScript, 변경 파일 ESLint, Next 프로덕션 빌드, OKF 테스트가 통과했다. 저장소 전체 ESLint는 기존 `tests/wh-file-summary.test.mjs`의 웹 API 전역 `no-undef` 8건으로 실패했다.

## 보유 쿠폰 조회 제목과 시작선 (2026-11-30)

공용 모달 레시피의 쿠폰 본문은 상품 쿠폰 제목을 PC 20px·모바일 16px로 표시한다. 첫 상품 위 시작선은 PC·모바일 모두 검정 1px이다. Chromium 1309px·1440px·390px에서 제목 크기와 선 색, 다음 상품 위의 #E9EAEB 구분선을 확인했다.

## 보유 쿠폰 조회 드롭다운 (2026-11-25)

상품별 사용 가능 수량과 전체 수량 아래 상세형 Dropdown을 표시한다. PC는 트리거 너비로 목록을 열며 모바일은 상품 쿠폰 바텀시트에 수량, 현재 선택과 목록을 표시한다. Figma의 트리거와 항목 여백은 세로 16px·가로 12px이며, 선택 라벨은 Pretendard 13px Medium/500, 목록 라벨은 Pretendard 13px Regular/400, 금액 숫자는 The Future HOKA 13px Medium/500이다. 최초 선택은 닫힌 시안의 7% 옵션을 사용한다.

`Dropdown`의 기본 입력형과 정렬형 옵션은 유지한다. 상세형은 보조값, 줄바꿈과 모바일 시트 제목·안내를 지원한다. 비활성 쿠폰은 목록에 표시하고 선택을 차단한다. 쿠폰 ID별 초안은 기존 `CheckoutCouponDialog`가 관리하며 적용 버튼과 합계는 퍼블리싱 확인용이다. 작업 트리 출처는 `src/components/common/atoms/Dropdown.tsx`, `src/components/common/layouts/ModalDialog.recipe.tsx`, `src/app/checkout/_components/CheckoutCouponDialog.tsx`와 `src/app/checkout/checkout-coupons.ts`다. [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

PC 1920px와 모바일 375px에서 주문서 버튼으로 팝업을 열어 쿠폰 목록, 사용 불가 상태, 상품별 선택, Escape 닫기와 선택 후 초점 복귀를 확인했다. 양쪽에서 닫힌 트리거는 51.5px 높이였으며 금액 숫자의 계산 스타일은 HOKA 계열 13px이었다.

## 검색 결과 제목

상품 검색 제목에서 건수 뒤의 ‘검색 결과’는 띄어 쓴다.

## 러닝 세션 빈 화면 문구

PC와 모바일 모두 ‘현재 운영 중인 세션이 없습니다.’로 표시한다.

## 회원 공통 혜택 목록 (2026-11-26)

마이페이지와 고객센터가 공유하는 `MembershipRewards`는 전달받은 공통 혜택을 목록으로 표시한다. 웹 2열과 모바일 개별 카드의 타이포그래피와 구분선은 [회원 공통 혜택 개정](support-design.md#회원-공통-혜택-개정-2026-11-26)을 따른다.

현재 표시 문구와 안내사항은 [회원등급 혜택 문구와 공통 안내사항](#회원등급-혜택-문구와-공통-안내사항-2026-12-01)을 따른다.

회원등급 안내 목록은 모바일에서 맨 위와 각 등급 하단에 1px 구분선을 두고 행 안쪽에 상하 24px, 좌우 16px 여백을 둔다. PC는 제목 아래 2px 선과 각 행 하단의 1px 선을 사용한다. 출처는 `src/components/membership/MembershipRewards.tsx`와 [회원등급 안내 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)이다.

회원등급 개인 요약은 모바일과 PC에서 같은 크기의 등급 배지를 등급명 왼쪽에 표시한다. RUNNER 배지는 63px × 72px이고 등급명은 36px, 이름과 안내 문구는 PC 16px·모바일 14px이며 이름의 당시 굵기는 700이었다. 현재는 [마이페이지 회원등급 PC·모바일 디자인](#마이페이지-회원등급-pc모바일-디자인-2026-11-27)의 Medium(500)을 적용한다. 아래 등급 안내 목록은 모바일용 작은 배지를 사용한다. 출처는 `src/components/membership/MembershipRewards.tsx`와 [회원등급 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)이다.

## 회원등급 혜택 문구와 공통 안내사항 (2026-12-01)

마이페이지 회원등급과 고객센터 온라인 회원등급 안내에 등급 할인 쿠폰은 분기별 1회, 무료 반품 쿠폰은 ELITE 3장·ADVANCED 2장·RUNNER 1장을 각각 연 1회 지급으로 표시한다. RUNNER의 가입 조건은 ‘회원 가입 즉시’이며 ELITE의 ‘스페셜 래플 응모 기회 제공’을 유지한다. 고객센터 개인 요약의 산정일은 매월 3일이다.

‘HOKA KOREA 회원 공통 혜택’은 회원 전용 상품 구매와 무료배송을 쿠폰 목록 앞에 표시한다. 신규 가입 쿠폰은 가입 즉시 발급하고 최초 1회, 재가입 제외, 유효 기간 1년을 안내한다. 첫 구매 감사 쿠폰은 구매 확정 후 24시간 내 발급하며 유효 기간은 3개월이다. 생일 쿠폰은 당일 발급과 6개월을 안내한다. 2026-12-28 사용자 제공 수정사항에 따라 카카오 친구 5천원 쿠폰은 공통 미리보기 데이터에서 숨겨 회원 혜택 안내와 마이페이지 회원등급에 표시하지 않는다. `MembershipBenefitsDisplay`의 선택형 `memberPerks`와 `notices`는 전달된 순서대로 표시하며 각 목록이 없거나 비면 해당 영역을 생략한다.

회원등급 하단 안내사항과 1:1 문의 유의사항은 `CautionSection`을 공유한다. 상단 1px 구분선, 위 여백 20px, 제목과 목록 사이 16px, 하이픈과 본문 사이 4px을 적용한다. 제목은 700이고 본문은 PC 14px·모바일 13px이다. 상품 문의는 기본으로 펼쳐진 기존 아코디언 안에서 작은 본문 크기의 `CautionList`를 사용한다.

출처는 [회원등급 화면설계서](https://www.figma.com/design/4cJ1LkWUgme3lklyQ9U8qr/), 사용자 제공 안내사항, `MembershipRewards.tsx`, `rewards-data.ts`, `CautionSection.tsx`, `InquiryCautions.tsx` 작업 트리다. [실행 검증](../development/verification.md#회원등급-혜택과-공통-안내사항-검증-2026-12-01).

### 마이페이지 일반 혜택 디자인

마이페이지 회원등급의 일반 혜택은 PC에서 40px 간격의 2열 행으로 배치한다. 행의 위아래 여백은 32px, 아이콘과 문구 사이 간격은 12px이다. 일반 혜택과 쿠폰의 1×60px 세로 구분선은 각 행의 중앙에 정렬하고 `#E9EAEB`를 사용한다. 모바일에서는 제목 아래 24px부터 한 열로 표시한다. 각 행의 위아래 여백은 20px, 아이콘과 문구의 간격은 8px이며 1px 가로선으로 구분한다. PC 문구는 Pretendard Medium 20px과 30px 행간, 모바일은 Bold 20px과 28px 행간을 사용한다. 회원·배송 아이콘은 공통 `Icon`의 20px `blue.100`으로 표시한다.

마이페이지 PC와 모바일은 쿠폰 목록 끝에서 안내사항 제목까지 20px을 둔다. PC에는 쿠폰 목록의 마지막 구분선이 있고, 모바일은 안내사항 상단선 1px을 20px 간격에 포함한다. 고객센터 회원등급과 1:1 문의는 공통 안내사항의 기본 배치를 사용한다.

2026-12-01 KST에 프로덕션 빌드의 마이페이지 기본·유지 프리뷰를 PC 1401px과 모바일 390px에서 확인했다. PC의 세 세로선은 공통 혜택 영역 왼쪽 기준 x=421px에 정렬됐고, 쿠폰 목록과 안내사항 사이의 외부 간격은 0px이었다. 모바일과 고객센터 회원등급·1:1 문의에서는 기본 상단선 1px을 확인했다. 출처는 사용자 브라우저 코멘트와 작업 트리의 `MembershipRewards.tsx`, `MembershipRewards.recipe.tsx`, `CautionSection.tsx`다.

후속 간격 요청에 따라 PC 1335px과 모바일 390px에서 쿠폰 목록 끝부터 안내사항 제목 배치까지 20px을 확인했다. 제목의 공통 Typography 시각 보정 1px은 배치 간격 계산에서 제외했다. 고객센터 로그인 전 화면의 기존 상단선과 목록 간격도 확인했다.

`memberPerks`는 기존 문자열과 아이콘을 지정한 `{ title, icon }`을 받는다. 두 화면에서 아이콘과 문구를 PC 2열, 모바일 1열로 함께 표시한다. 출처는 [HOKA 디자인의 PC·모바일 공통 혜택](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)과 `MembershipRewards.tsx`, `MembershipRewards.recipe.tsx`, `rewards-data.ts`, `Icon.assets.ts` 작업 트리다. [실행 검증](../development/verification.md#마이페이지-일반-혜택-디자인-검증-2026-12-01).

상품리뷰의 작성 가능 목록과 작성한 목록은 `OrderProductSummary`의 review 설정을 공유하며 PC와 모바일 모두 96px × 96px 썸네일을 사용한다.

공통 `RatingStars`는 표시형과 선택형 모두 호카 블루를 기본색으로 사용한다. 별의 채움과 윤곽은 점수를 나타낸다.

VerificationCountdown은 모든 호출부에 accent를 적용한다. Typography와 Badge의 강조 색상 이름은 accent이며 Panda의 red.80(#E10F00)을 참조한다. 원색 토큰은 색상 가이드에서 계속 표시한다.

## 최근 본 상품 전체삭제와 빈 목록 (2026-11-26)

설계서의 최근 본 상품 목록 있음·없음 화면에 맞춰 제목 오른쪽에 `전체삭제`를 표시한다. 설계서의 모바일 버튼은 53×21px이지만 앱에서는 기존 `Button`의 secondary/short 규격을 사용한다. 목록이 비면 비활성으로 표시한다. 상품 페이지 방문 안내는 모바일에서 두 줄이며, 최대 50개·14일 보관 안내는 목록과 빈 화면에서 별도로 표시한다. 빈 제목은 [EmptyState 공통 규칙](#emptystate-고정-디자인-규칙-2026-11-18)을 따른다.

전체삭제 서비스는 마이페이지 통합 소유자가 연결한다. 버튼은 표시용이며 연결 시 요청 중 중복을 막고, 실패 시 목록 유지 및 재시도, 성공 시 목록·건수 갱신과 이전 응답 배제를 담당한다.

출처는 [HOKA 설계서](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 최근 본 상품 목록 화면과 `src/app/mypage/_components/MyPageProductHistory.tsx` 작업 트리다. 제공 설계서는 360×768 모바일 기준이다.

PC 1440×900과 모바일 360×768에서 버튼 높이 40px, 빈 화면 비활성, 안내와 가로 넘침 없음, 빈 제목 22px/20px·400·행간 120%를 확인했다. IA에서 상태명과 URL로 검색 후 양쪽 플랫폼에서 링크를 열고 빈 목록 직접 URL을 새로고침했다. 기록: codex/gpt-6, 2026-11-26T08:49:18.710Z.

## 상품 카드 프로모션 배지 공통 색상 (2026-11-26)

사용자 확정으로 상품 목록·검색·상품 내역·쇼케이스와 상세의 `ProductIdentity`에서 `New`, `Best`, `Exclusive` 라벨을 기존 red80 토큰(#E10F00)으로 표시한다. PC와 모바일에 동일하게 적용하며 여러 라벨 사이 구분선도 같은 색을 사용한다. `promotionTone` 입력과 사용처별 지정을 제거했다. 앞선 상품 내역의 플랫폼별 배지색 기록은 이 공통 기준으로 갱신한다.

출처는 사용자의 색상 및 공통 적용 지시, `ProductCard.tsx`, `MyPageProductHistory.tsx`, `ProductDetailContent.tsx`, 퍼블리싱 가이드 `ProductCardGuide.tsx` 작업 트리다. PC 1440×900과 모바일 360×768에서 최근 본 상품·관심상품·퍼블리싱 가이드의 프로모션 색을 rgb(225, 15, 0)으로 확인했다. 기록: codex/gpt-6, 2026-11-26T08:49:24.875Z.

공통 오류·점검 화면(`SystemStatusPage`)의 제목은 PC 20px·모바일 18px Medium(500), 안내 본문은 두 화면 모두 14px Regular(400)이다.

## 최근 본 상품 빈 목록 타이포그래피

`src/components/common/atoms/EmptyState.recipe.tsx`의 history 레이아웃은 제목을 PC 20px·모바일 18px, 설명을 PC 16px·모바일 14px로 표시한다. 두 문구 모두 Regular(400)를 사용한다.

## 공통 안내·확인 모달 타이포그래피

`src/components/common/layouts/ModalDialog.recipe.tsx`에서 상단 제목은 PC 24px·모바일 20px Bold, 일반 안내 제목은 PC 20px·모바일 18px Bold, 설명은 양쪽 16px Regular를 적용한다. 아이디 찾기 결과값은 별도 결과형 타이포그래피를 사용한다.

## 고객센터 제목과 상단 구분선

DataList.recipe.tsx의 thinTertiary는 목록과 상세 영역에서 공유하는 1px solid 구분선이며 색상은 color/text/tertiary다.

## 마이페이지 회원등급 PC·모바일 디자인 2026-11-27

2026-12-01 사용자 브라우저 코멘트에 따라 공통 개인 요약의 회원 이름에 PC 16px·모바일 14px Medium(500)을 적용한다. 뒤 안내 문구는 Regular(400)다. Chromium PC 1440px·모바일 390px에서 마이페이지와 고객센터의 계산 스타일을 모두 확인했다. 출처는 `MembershipRewards.tsx` 작업 트리다.

사용자 브라우저 코멘트에 따라 마이페이지 산정 안내는 첫 문장 뒤에서 줄을 나누고, `※`로 시작하는 실제 구매금액 안내 문장은 쉼표 뒤 강제 줄바꿈 없이 이어서 표시한다. 좁은 화면에서는 영역 너비에 맞춰 자연스럽게 줄바꿈한다. `MembershipRewards.tsx`의 마이페이지 공통 안내에 적용한다.

사용자 브라우저 코멘트에 따라 100% 진행 상태의 상향 예정에는 `0원 구매시 등급 업!`, ELITE 달성에는 `ELITE 달성!` 툴팁을 표시한다. `MembershipRewards.tsx`는 너비 12px인 꼬리의 중심을 몸체 좌우 끝에서 최소 18px 떨어뜨리고, 꼬리 윗면을 몸체에 1px 겹쳐 반지름 12px인 모서리에서도 연결되도록 한다.

마이페이지 툴팁은 진행 바 너비를 기준으로 꼬리 끝과 원형 핸들 중심을 맞춘다. 양 끝에서도 꼬리가 몸체에서 떨어지지 않도록 몸체 위치를 함께 조정한다. Chromium PC 1574px·모바일 375px에서 28%·32%·100%의 중심 차이가 0.02px 미만이고 꼬리 겹침이 1px인 것을 확인했다. 실제 구매금액 안내는 PC에서 한 줄이고 두 폭에서 모두 가로 넘침이 없었다. 출처는 사용자 브라우저 코멘트와 `MembershipRewards.tsx` 작업 트리다.

PC 구매금액 카드는 240px 너비와 32px 안쪽 여백을 사용한다. 라벨은 왼쪽 위에, 금액은 오른쪽 아래에 두고 숫자와 원 단위는 아래쪽 끝을 맞추며 2px를 띄운다. 라벨은 Pretendard 16px/500, 숫자는 The Future HOKA 22px/900, 원 단위는 Pretendard 16px/400이다. 모바일은 진행 카드와 12px를 띄우고 라벨과 금액을 한 행에 배치한다. 라벨은 Pretendard 14px/500, 숫자는 The Future HOKA 16px/700, 원 단위는 Pretendard 16px/400이며 숫자와 원 단위를 2px 간격으로 세로 중앙에 맞춘다.

마이페이지의 진행 바 아래 안내는 `tierProgress.notice` 문자열을 표시한다. 날짜·금액의 숫자와 영문 등급명은 The Future HOKA Medium, 한글과 단위는 Pretendard Medium을 사용한다. PC·모바일 모두 13px/500과 150% 행간을 적용한다. 안내는 진행 카드 왼쪽에서 32px 들어가며 금액 행과 PC 8px, 모바일 16px 간격을 둔다. 모바일 안내는 내용 너비를 기준으로 오른쪽 정렬하며 좁은 폭에서는 자연스럽게 줄바꿈한다. 진행 바와 금액 행 사이의 24px 간격은 PC에서 가로로, 모바일에서 세로로 적용한다. 출처는 `MembershipRewards.tsx`, `mypage-display.ts` 작업 트리와 [회원등급 안내 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이다.

최신 마이페이지 산정 시안은 진행 바의 8px 높이와 24px 표시점을 유지한다. 툴팁은 PC 14px·모바일 12px이며 본문은 400, 일반 툴팁의 첫 금액 숫자는 500이다. 하락 위험의 툴팁은 두 플랫폼에서 12px/400이다. 새 문구가 줄바꿈될 때 툴팁 높이는 내용에 맞춰 늘어난다. 모바일 진행 카드 최소 높이는 159px이다. 실제 확정 구매금액이 기준을 초과해도 숫자를 그대로 표시하고 진행 바만 최대 100%를 표시한다. 산정 기준 안내는 매월 3일과 전월 말일 기준 최근 1년 구매금액을 명시한다. [케이스와 IA 연결](routing.md#마이페이지-회원등급-산정-케이스-2026-11-27).

Chromium PC 1630px·모바일 375px에서 상향 예정·유지·하락 위험·하락 예정의 문자별 폰트, 크기·굵기와 안내 위치를 확인했다. 하락 예정은 모바일 750px·320px에서도 간격과 안내 영역의 가로 넘침 여부를 확인했다.

마이페이지 툴팁은 문구에 지정된 줄바꿈을 표시하며 진행률의 접근성 이름에서는 줄바꿈을 공백으로 읽는다. 기본 RUNNER의 짧은 등급 상향 문구는 툴팁에, 구매 확정 안내는 진행 바 아래에 표시한다. 하락 예정과 ELITE 유지도 툴팁을 사용한다. [최신 케이스별 표시 데이터](routing.md#마이페이지-회원등급-산정-케이스-2026-11-27).

`MembershipRewards`는 마이페이지와 고객센터에 같은 개인 요약과 혜택 배치를 적용한다. PC 등급 안내와 공통 혜택 제목은 28px/700, 등급명은 22px/900이다. PC의 등급 조건은 ELITE·ADVANCED·RUNNER 모두 20px/700이다. 등급 혜택 목록은 16px/500과 세로 간격 8px을 적용한다. 배지와 설명 열 사이 간격은 56px, 공통 혜택 두 열 사이는 40px이다.

모바일 요약의 등급명은 36px/900이고 배지는 등급 안내 행 오른쪽에 배치한다. 등급명은 22px/900, 등급 조건은 16px/700, 혜택 설명은 14px/400이다. 등급 설명 목록의 세로 간격은 4px이다. 공통 혜택 제목과 쿠폰명은 20px/700이고 구분선 목록의 행 안쪽 여백은 20px이다. `rewards-data.ts`의 선택적 `accountMobile`은 쿠폰명과 유효 기간의 줄 구성을 제공한다. 생략하면 기본 제목과 설명을 사용한다.

출처는 [HOKA 마이페이지 회원등급 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 `src/components/membership/MembershipRewards.tsx`, `src/components/membership/rewards-data.ts` 작업 트리다. 원본의 Regular·Medium·Bold·Black 스타일 및 숫자 굵기를 대응하는 기존 폰트로 매핑했다. 변수의 굵기 모드 이름은 확인하지 못했다. 2026-11-27 KST에 Chromium PC 1440px과 모바일 375px에서 계산 스타일과 배치, 모바일 쿠폰 줄 구성, Pretendard Medium·Regular·Bold의 실제 사용과 HOKA 900 face 로드를 확인했다. 모바일 320px에서 회원등급 본문은 가로 넘침이 없었고 상단 공용 배너 링크에서 약 3px 넘침이 관찰됐다.

Figma 원본의 회원등급 본문 텍스트 레이어 82개(PC 42개, 모바일 40개)를 문자 구간 단위로 재확인했다. 같은 레이어 안의 글자별 굵기 변경은 없었다. 모바일 쿠폰 설명 세 곳의 유효 기간은 글자 구간 색상 `#707070`을 사용하며, 카카오 쿠폰은 유효 기간 레이어 전체가 같은 색상이다. 모두 14px/400이다. 모바일 쿠폰명 네 곳은 20px/700과 행간 140%를 사용한다. PC·모바일 진행 안내의 강조 금액 숫자는 Pretendard 14px/500이고, 뒤 문구는 14px/400이다. 진행률 현재 금액과 목표 금액에는 The Future HOKA 14px/500·400을 각각 사용하며, 뒤의 단위는 같은 크기·굵기의 Pretendard다.

Chromium PC 1440px·모바일 375px에서 숫자와 단위의 계산 폰트·굵기를 각각 확인했다. 모바일에서 쿠폰명 네 곳의 28px 행간과 유효 기간 네 곳의 400 굵기 및 `#707070` 색상을 확인했다. 고객센터 모바일 기본 배치의 쿠폰명은 기존 16px/700과 24px 행간을 사용한다.

## 마이페이지와 FAQ UI 검수 반영 (2026-11-27)

마이페이지 인사말은 이름 Bold(700), ‘님’ 24px Medium(500), 검정 `#000000`을 사용한다. 마이페이지 메뉴 그룹 제목도 검정과 Bold를 사용한다. 로그아웃 확인창은 기존 확인형 모달의 아웃라인 취소와 기본 확인 버튼을 사용하고 이 팝업의 그림자를 제거한다. 취소하거나 닫으면 현재 표시를 유지하고 확인하면 기존 로컬 헤더 표시 전환이 실행된다.

마이페이지 회원등급의 제목선과 재입고 알림 상품 목록 상단선은 1px이며 모바일 등급 행의 위쪽 여백과 우측 배지의 시작점은 28px이다. 신청내역의 상태 라벨은 PC 16px·모바일 14px이다. FAQ의 `Q`는 700이고 질문 첫 줄의 기준선에 맞춘다.

회원정보의 PC 값 열은 마케팅 수신 여부 열과 같은 시작점을 사용한다. 편집 시 인증번호 요청 버튼 전후 간격은 24px이고 마케팅 동의 제목은 700이다. 배송지 관리 제목은 700이며 목록 제목선은 1px, 추가·수정과 빈 목록의 제목선은 제거했다. 회원정보·배송지 오류 문구는 폼 오류 색을 사용한다. 두 화면의 주소 찾기 버튼은 오류가 있어도 입력 상자의 세로 가운데에 놓이며 검색 팝업 반경은 8px이다. 상품리뷰·배송지 빈 상태의 제목은 [EmptyState 공통 규칙](#emptystate-고정-디자인-규칙-2026-11-18)을 따른다.

추가 사용자 브라우저 주석에 따라 문서의 기본 글자색을 공통 Primary 검정 `#000000`으로 연결했다. 세션 장소와 거리 사이의 세로 Divider는 PC·모바일에서 1×10px과 `black.40`을 사용한다. 출처는 `src/styles/global.scss`와 `RunningSessionEntriesContent.tsx` 작업 트리다.

출처는 [HOKA UI 수정사항](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 마이페이지·고객센터 섹션, 사용자 응답 주석과 위 작업 트리 소스다. [직접 확인 URL](routing.md#마이페이지와-faq-ui-검수-확인-경로-2026-11-27).

Codex는 2026-11-27 KST에 Chromium PC 1440px·모바일 375px에서 인사말의 크기·굵기·색, 로그아웃 취소·확인과 로컬 헤더 전환, 회원등급과 재입고 알림의 1px 선, 신청 상태 라벨과 FAQ 정렬을 확인했다. 회원정보 값 열은 PC에서 같은 x 좌표였고 두 플랫폼의 인증번호 요청 버튼 위아래는 24px였다. 회원정보·배송지 오류 색은 `#CC0000`이고 우편번호 버튼과 입력 상자의 세로 중심 차이는 0px이었다. 두 우편번호 팝업의 반경 8px 및 Escape 닫기, 상품리뷰·배송지 빈 제목의 PC 22px·모바일 20px도 확인했다.

변경 TSX의 ESLint·Prettier, 전체 TypeScript, Panda 생성과 Next.js 프로덕션 빌드를 통과했다. App Router·OKF·공통 폼 테스트 58개 중 56개가 통과했고 Badge 타이포그래피와 프로모션 클래스 검증 두 건은 변경 전 HEAD에서도 동일하게 실패했다.

## 상품 옵션 요약 순서 2026-11-27

`src/lib/formatProductOptions.ts`는 준비된 상품 옵션을 `색상, 사이즈, 발볼` 순서로 연결한다. 빈 값에는 구분자를 붙이지 않으며 화면에서 수량을 전달하면 마지막에 표시한다. `Black, 250, Regular`, 발볼이 없는 `Black, M, 2개`, 빈 옵션을 직접 검증했다. 퍼블리싱 가이드 예시와 주문서 쿠폰 표시 데이터에도 같은 순서를 사용한다. 출처는 사용자 응답 주석, `AGENTS.md`와 `formatProductOptions.ts` 작업 트리다. [적용 화면과 브라우저 검증](routing.md#상품-옵션-순서와-반품-상세-표시-2026-11-27).

## 주문 취소·반품 상태 문구 2026-11-27

주문 취소·반품의 사유 코드 `mind`와 관련 상세 예시는 `단순 변심`으로 표시한다. 반품 상세의 완료 예시는 두 플랫폼 모두 `환불완료`를 사용한다. 출처는 `src/components/orders/order-policy.ts`, `src/components/orders/orders.data.ts` 작업 트리와 사용자 확인이다.

## 반품 상세 무료반품 쿠폰 문구 2026-12-08

반품 상세의 환불안내에서 반품비 라벨과 금액의 상단을 맞춘다. 금액과 `(무료반품 쿠폰적용)`은 PC·모바일 모두 2px 간격으로 세로 배치하고 오른쪽에 맞춘다. 모바일의 금액 영역은 최대 189px이며, 좁은 화면에서는 96px 라벨을 뺀 가용 너비 안에서 줄어든다. 쿠폰 문구는 Pretendard Regular(400), PC 16px, 모바일 14px, 행간 150%, `#4D4D4D`를 사용한다. 금액과 원 단위는 Medium(500)이며, PC 숫자는 Pretendard, 모바일 숫자는 The Future HOKA를 사용한다. `ClaimDetailDisplay.feeNote`가 있을 때 쿠폰 문구를 표시하며, 운영 데이터의 문구는 주문 기능 소유자가 준비한다.

출처는 [HOKA Design 반품비 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 사용자 브라우저 코멘트와 상단 정렬 요청, `OrderDetails.tsx`와 `orders.data.ts` 작업 트리다. 로컬 Chromium에서 [반품 상세 미리보기](http://localhost:3000/mypage/orders/preview-return-detail)의 PC 1440px과 모바일 390px·320px에서 라벨과 금액의 상단 위치, 세로 2px 간격, 오른쪽 정렬, 반품비 행의 영역 내 표시를 확인했다. 취소 상세에는 해당 문구가 표시되지 않았다.

## 회원등급 진행 금액과 단위 줄바꿈 2026-11-27

진행 금액 행은 PC 기본 너비를 최소 너비로 사용하고 숫자와 원 단위를 한 줄에 표시한다. 숫자와 단위의 기존 폰트와 굵기는 유지한다. Codex는 마이페이지 회원등급과 로그인 상태 고객센터에서 1424px, 1025px, 375px, 320px로 한 줄 표시와 금액 영역 가로 넘침 여부를 확인했다. 출처는 사용자 브라우저 코멘트와 src/components/membership/MembershipRewards.tsx 작업 트리다.

## 상품 목록과 검색 신상품순 기본 정렬 2026-11-27

상품 목록과 검색 결과의 PC 정렬 드롭다운과 모바일 필터는 신상품순·높은가격순·낮은가격순을 공유한다. 정렬 미지정, 빈 값, 알 수 없는 값, 기존 베스트순은 신상품순으로 표시한다. 표시 fixture의 신상품 정렬은 기존 New 프로모션 우선과 ID 순서를 사용한다.

Featured 진입 URL의 sort 토큰은 분류명과 이동 경로를 표시한다. 기존 sort=popular, sort=new, sort=coming-soon, sort=sale은 그대로 진입한다. Featured 목록에서 선택한 정렬은 order에 기록하고, 일반 목록과 검색은 sort에 기록한다. 통합 소유자가 실제 조회를 연결하며 data.items 표시는 전달된 순서를 따른다.

출처는 사용자 브라우저 코멘트와 ProductListingPage.tsx, productSortOptions.ts, productListingMetadata.ts, filterProducts.ts 작업 트리다. Codex는 PC 상품 목록과 검색·기존 Best 링크의 정렬 항목과 기본 선택, 가격순 선택 후 Best 제목과 뒤로가기, 모바일 필터의 기본 선택과 적용 후 URL을 확인했다.

## 회원등급 최신 혜택 문구 2026-11-27

ELITE·ADVANCED·RUNNER의 할인 쿠폰은 월 1회로 표시한다. 무료 반품 쿠폰은 ELITE 3장·연 3회, ADVANCED 2장·연 2회다. RUNNER의 등급 조건은 회원 가입 시 기본 설정 등급으로 표시한다. PC 시안은 RUNNER에 3장·연 3회를 중복 표기하고 모바일 시안은 1장·연 1회다. 사용자 확정과 모바일 시안에 따라 두 플랫폼 모두 1장·연 1회를 사용한다. 신규 가입·첫 구매·카카오 쿠폰의 PC 문구 띄어쓰기를 시안에 맞췄다. 고객센터와 마이페이지는 이 혜택 데이터를 공유한다.

마이페이지 미리보기의 구매금액은 PC 258,000원과 모바일 182,500원이며, 진행 툴팁은 두 플랫폼에서 120,000원 구매시 등급 업!을 표시한다. Codex는 PC 1920px와 모바일 375px에서 혜택 문구, 구매금액에 실제 로드된 The Future HOKA PC 22px/900·모바일 16px/700, 툴팁 숫자의 Pretendard 14px/500과 금액의 한 줄 표시를 확인했다. 고객센터 로그인 전후와 회원등급 조회 중·실패 미리보기도 확인했다. 출처는 [HOKA Design 회원등급 PC·모바일 프레임](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 사용자 코멘트 및 rewards-data.ts 작업 트리다.

비밀번호 재설정의 비밀번호 입력 조건은 영문·숫자·특수문자를 포함한 10~20자이며 입력 중 오류에는 공통 TextFormField를 사용한다. 출처는 `src/lib/passwordValidation.ts`다.

공통 모달은 열릴 때 팝업 자체에 포커스를 둔다. Tab으로 닫기 버튼을 선택하면 공통 아이콘 버튼의 키보드 포커스 표시를 사용한다.

OrderActionBar는 PC에서 투명 배경으로 상위 주문내역 패널 색을 드러내고, 모바일 고정 영역은 흰 배경을 사용한다.

공통 Button 텍스트의 줄높이는 기본 Button·Typography 스타일을 따른다. 작성 가능한 리뷰와 내가 작성한 리뷰의 버튼은 개별 1.3 줄높이 지정 없이 공통 스타일을 사용한다.

공통 ModalDialog의 일반 안내 본문 제목은 messageSize 기본값 default를 사용한다. large는 PC 28px·모바일 20px Black(900)을 적용한다. 아이디 찾기 결과형은 전용 스타일을 사용한다.

마이페이지와 고객센터의 페이지 제목은 Typography의 PC `h6`와 모바일 `h7`을 사용한다. 실제 규격은 각각 32px과 22px이며 두 화면 모두 Bold(700)다. 고객센터 기본 헤더는 `CustomerCenterLayout`에서 적용한다.

공통 ProductPrice의 할인율 문구에는 모든 variant에서 accent 색상을 적용한다.

공통 ProductCard의 history variant는 상품명·성별을 PC 16px Medium, 모바일 13px Medium으로 표시하고 가격도 같은 크기 기준을 적용한다. 관심상품과 최근 본 상품에 동일하게 적용한다.

문의의 주문상품은 `OrderProductSummary`의 `inquiry` variant를 사용하며 PC·모바일 모두 이미지 64px을 적용한다. 이름과 옵션은 [주문 상품 요약의 공통 규격](#주문-상품-요약의-글자-크기와-굵기)을 적용한다.

## 주문 취소와 배송조회 팝업 검수 (2026-11-30)

주문 취소 신청의 상품 선택과 배송조회 팝업의 기본정보·상품추적 제목은 PC·모바일 16px/600을 사용한다. 상품 선택은 모달 레시피의 claim 스타일이며 보유 쿠폰 조회의 제목 스타일은 coupon에서 관리한다. 출처는 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 검수 보드와 모달 레시피 작업 트리다.

Codex가 2026-11-30 KST에 PC 1440px·모바일 390px에서 주문 취소 신청·배송조회 제목을 확인했다.

## 문의 주문 조회와 드롭다운 오류 표시 (2026-11-30)

1:1 문의 주문 상품 조회의 목록 시작선은 검정 1px이다. 공통 Dropdown의 오류 안내 문구는 Panda 오류 색상 토큰으로 표시한다. 출처는 모달 레시피와 Dropdown 작업 트리다. [고객센터 UI 검수](support-design.md#고객센터-ui-검수-2026-11-30).

`DateRangeSearch.dateFields`의 기본값은 `always`이며 생략·`undefined`에서도 날짜 입력과 조회를 항상 표시한다. `custom`을 지정하면 직접설정이 선택됐을 때 날짜 입력과 조회를 표시한다. 주문 상품 조회의 기간별 고정 미리보기 두 개가 이 옵션을 사용한다. 출처는 `DateRangeSearch.tsx`와 `InquiryOrderLookup.tsx` 작업 트리다. [시안 상태와 경로](inquiry-design-2026-11-02.md#11-문의-ia-상태-재검수-2026-11-30).

PC 주문 상품명은 Typography의 EN B4M으로 16px/500·행간 24px·검정을 적용하고, 가운데 정렬된 flex 행으로 표시한다. 모바일 이름은 기존 20px/700·행간 24px이다. Codex가 PC 1548px·모바일 390px에서 계산 스타일을 확인했고 PC 한글 글리프는 Pretendard Medium으로 표시됐다. 출처는 사용자 브라우저 코멘트와 InquiryOrderLookup 및 모달 레시피 작업 트리다.

후속 재검수에서 모바일 주문 상품명을 EN B7M(13px/500)으로, PC 주문 조회 팝업 제목을 24px/400으로 적용했다. 문의 유형의 기본 검정 외곽선과 오류 외곽선 #C00은 문의 등록 화면이 소유한다. 고객센터 문의 유의사항은 제목 14px/700과 PC 14px·모바일 13px 본문을 사용한다. [1:1 문의 적용 규격](inquiry-design-2026-11-02.md#11-문의-pc모바일-스타일-재검수-2026-11-30).

## 보유 쿠폰 조회 구분선과 할인 라벨 (2026-11-30)

보유 쿠폰 조회에서 장바구니 쿠폰 행은 상단선 없이 하단 검정 1px 선을 표시한다. 금액 요약의 상품할인·장바구니 라벨은 PC·모바일 #4D4D4D이고 모바일 크기는 12px이다. 색상은 CheckoutCouponDialog의 두 행의 라벨에 적용한다. 출처는 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 검수 보드와 주문 결제 브라우저 코멘트다.

Codex가 2026-11-30 KST에 PC 1440px·모바일 390px에서 쿠폰 행 하단선과 할인 라벨 색상을 확인했다.

## 주문 추천 상품의 공통 표시 (2026-11-30)

`OrderRecommendations`는 장바구니, 빈 장바구니, 주문완료에서 받은 추천 표시 데이터를 `ProductCard`에 연결한다. 캐러셀과 소형 목록 모두 공통 본문 정책을 적용한다. 캐러셀의 이미지와 본문 사이 간격은 `thumbnailSpacing="recommendation"`을 사용한다. 추천 조회와 로딩·오류·재시도·갱신은 각 호출 화면의 연결 소유자가 담당한다. 출처는 `OrderRecommendations.tsx` 작업 트리와 사용자 요청이다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

Codex가 PC 1548px에서 주문완료 캐러셀의 시작·끝 버튼 비활성화 및 왕복 탐색을 확인했다. 모바일 390px에서는 버튼이 숨겨진 상태에서 가로 드래그로 레일이 움직이는 것을 확인했다. 주문완료 레일에는 네이티브 스크롤바를 표시하지 않는다.

## 사이즈 차트 헤더 경계선 (2026-11-30)

공통 `DataTable`의 `striped`에서는 행이 있는 `tbody`가 바로 뒤에 올 때 마지막 헤더 행의 아래쪽 테두리를 제거한다. 머리글과 본문 경계는 첫 행의 위쪽 1px 테두리로 그린다. 출처는 사이즈 가이드 브라우저 코멘트와 `DataTable.tsx` 작업 트리다.

Codex가 Chromium PC 1548px·모바일 390px, DPR 1에서 실제 경계가 2픽셀에서 1픽셀로 줄어든 것을 확인했다. 모바일 DPR 2에서는 4픽셀에서 2픽셀로 줄었고, PC DPR 1.25에서는 본문 테두리만 남긴 비교 캡처와 경계 픽셀이 일치했다.

## 런클럽 목록과 빈 화면 UI (2026-12-01)

Road·Trail 배지의 목록·상세 공통 표시와 상세 정보 표의 12px 행 간격은 [분류 배지와 상세 정보 UI](running-session-design.md#분류-배지와-상세-정보-ui-2026-12-01)를 따른다. `OrderActionBar`의 모바일 상단 구분선은 기본형과 `mobileOnly`에 모두 `black.20`을 사용한다.

`/running/running-session`과 `/running/running-session/preview-empty`의 유형 필터는 공통 Button을 사용한다. PC는 120×40px, 모바일은 높이 32px의 둥근 버튼이다. 모바일 설명은 좌우 16px 여백 사이를 채우고 필터 오른쪽에 세션 신청 내역 링크를 둔다. PC 빈 화면에서는 신청 내역 링크를 제거했다.

목록 카드의 Road·Trail 배지는 PC·모바일 모두 Bold(700)다. PC 이미지는 모서리 반경 0px과 날짜·장소·거리 32px을 사용하며, 제목에서 세션 정보까지 8px, 정보에서 자세히 보기까지 24px을 사용한다. 모바일은 카드 하단의 추가 패딩 48px을 제거해 정보에서 다음 이미지까지 32px을 사용한다. 모바일 간격은 수치가 없는 시안 주석을 기존 본문 패딩과 그리드 간격으로 해석했다.

PC 1920px과 모바일 375px 브라우저에서 목록·빈 상태, 필터 전환, 링크 배치와 카드 계산값을 확인했다. 320px에서도 필터와 링크가 한 줄에 들어갔다. 해당 폭에서 공통 푸터의 사업자정보확인 링크로 인해 문서 스크롤 너비가 323px이었다. 작업 트리 출처는 `RunningSessionPage.tsx`와 `RunningSession.recipe.tsx`다. [HOKA 디자인의 HOKA Run Club 12월 1일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

## 회원등급과 런클럽 레시피 소유권 (2026-11-30)

마이페이지 회원등급과 고객센터 회원혜택이 공유하는 `MembershipRewards`의 등급 배지·제목과 혜택·진행 안내·툴팁 스타일은 [MembershipRewards.recipe.tsx](../../src/components/membership/MembershipRewards.recipe.tsx)에 둔다. 등급별 스타일과 PC·모바일 배치는 두 화면에서 공유한다.

[RunningSession.recipe.tsx](../../src/components/running-session/RunningSession.recipe.tsx)는 목록의 `runClubStyles`와 세션 상세의 `runClubDetailStyles`, 요약 목록 슬롯, 신청 팝업 스타일을 제공한다. 상세 화면은 요약 목록의 `hero`·`guide` 슬롯에 원래의 raw 스타일 합성 순서를 사용한다. [적용 경로](routing.md#보유-쿠폰과-러닝-세션-상세-레시피-2026-11-30).

같은 작업 트리의 소스 복제본에서 스타일 이동 전후 Panda 생성 결과를 비교해 선택자별 선언 5,055개가 일치함을 확인했다. Chromium 1440px·390px에서 회원등급·고객센터 회원혜택, 보유 쿠폰 목록과 상세 미리보기, 런클럽 목록·세션 상세·신청 확인 미리보기를 확인했다.

## 목록 시작선과 제목 밑줄 공통화 (2026-12-01)

기존 요소의 검정 시작선과 밑줄은 `dataListBoundaryRecipe`에서 관리한다. 상단 `thinStrong`은 1px, `strong`은 2px이다. 하단 `strong`과 `thickStrong`은 각각 1px과 2px이며 `desktopThickStrong`은 PC에만 2px을 표시한다. `DataList`의 시작선과 경계 레시피의 기본값은 기존과 같다. 제목 패딩과 항목 조건은 화면 소유자가 관리한다.

회원등급 제목, 보유 쿠폰 제목과 상품 시작선, 문의 주문 상품 조회 시작선에 공통 규격을 적용했다. `AccountDataList`의 2px 시작선은 기존 레시피로 교체했고 운영 호출처가 없어 소스와 생성 CSS를 확인했다. [경로와 브라우저 검증](routing.md#목록-시작선과-제목-밑줄-공통화-2026-12-01).

## 목록 행 회색 구분선 재사용 (2026-12-01)

매장 찾기·배송지·1:1 문의의 행 하단은 `dataListBoundaryRecipe({ bottom: "subtle" })`로 1px `#E9EAEB` 선을 적용한다. 러닝세션 신청내역은 이미 목록 루트에 적용한 `dataListRecipe`의 기본 `rowBorder: "subtle"`을 사용한다. 1:1 문의는 마지막 행에서 선과 아래 패딩을 생략한다. 화면별 행 패딩과 간격은 기존 소유자가 유지한다. [적용 경로](routing.md#목록-행-회색-구분선-재사용-2026-12-01).

## 주문 상세 금액 행 공통화 (2026-12-01)

`AmountRow.presentation`의 기본값은 `standard`이며 생략과 명시적 `undefined`가 같은 기본 스타일을 사용한다. `orderDetail`은 회색 `b6` 라벨, `b6M` 금액, 16px 기본 틈을 적용한다. 라벨과 금액을 행 양쪽에 놓는 HStack을 공유하고 기존 `labelWeight` 및 행 배치 오버라이드를 유지한다. 장바구니와 주문결제는 기본 표시를 사용한다. [적용 경로 및 검증](routing.md#주문-상세-금액-행-공통화-2026-12-01).

## 목록 더보기 배치 공통화 (2026-12-01)

`dataListRecipe().loadMore`를 목록 더보기 영역의 기존 VStack에 적용한다. PC와 모바일에서 위 여백 24px 및 가로 가운데 정렬을 공통 지정한다. 버튼 크기, 글자 굵기 400, 카운터, 노출 조건과 클릭 동작은 기존 버튼과 화면 소유자가 관리한다. [적용 경로 및 검증](routing.md#목록-더보기-배치-공통화-2026-12-01).

## 고객센터 답변 패널 배경 공통화 (2026-12-01)

FAQ와 1:1 문의의 답변 배경은 Panda 의미 토큰 `surface.answer`를 사용한다. 토큰은 `black.10`을 참조해 기존 `#F7F7F9`를 표시한다. FAQ 답변의 패딩과 본문 배치, 1:1 문의의 PC·모바일 패딩과 답변일 위치는 각 답변 컴포넌트가 관리한다. [확인 경로](routing.md#고객센터-답변-패널-배경-공통화-2026-12-01).

## 메인 콘텐츠 카드 홈 레시피 통합 (2026-12-01)

`MainContentCard`의 기존 카드 유형별 Panda 스타일은 `home.recipe.tsx`의 `mainContentCardStyles`에서 관리한다. 홈 카테고리·Explore·신발 찾기의 섹션별 클래스는 같은 파일의 `homeStyles`에서 적용한다. 기존 variant 선언과 raw 헤더 스타일의 합성 순서를 유지했다. 출처는 `home.recipe.tsx`와 `MainContentCard.tsx`의 작업 트리다.

Codex가 생성 CSS를 개별 선택자로 펼쳐 선언 5,030개가 일치함을 확인했다. Chromium PC 1440×900과 모바일 390×844에서 홈 Explore와 퍼블리싱 가이드 캐러셀을 이동 전후 비교했다. 모바일은 두 쌍의 모든 픽셀이 일치했고 PC는 각각 공통 헤더의 2픽셀과 6픽셀에 차이가 있었다. [사용 경로](routing.md#메인-콘텐츠-카드-사용-경로-2026-12-01).

## 기획전 상품 카드의 글자 스타일과 간격 (2026-12-08)

2026-12-08 적용 당시 기획전 카드의 배지는 PC 14px·모바일 13px Medium(500), 성별·상품명·판매가 숫자는 PC 16px·모바일 13px Medium으로 표시했다. 판매가 원 단위는 같은 크기의 Bold(700)였고 활동 태그는 PC 14px·모바일 12px Regular(400), PC 옵션 요약은 14px Regular였다. 행간은 150%였다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

썸네일과 본문 사이는 10px, 본문 그룹과 배지 아래는 6px, 상품명에서 가격까지는 4px다. 성별과 상품명 사이는 PC 0px·모바일 2px, 활동 태그 위 패딩은 PC 6px·모바일 2px이다. 모바일 본문 좌우 패딩은 기존 10px을 사용한다.

Codex는 2026-12-08T17:01:57+09:00에 Chromium의 1440×900 및 390×900 뷰포트에서 일반·할인 카드의 크기, 굵기, 행간과 간격을 확인했다. 출처는 공통 카드와 레시피의 작업 트리 및 [HOKA Design 파일의 기획전 PC·모바일 카드 수정 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이다.

## 기획전 상품 카드 품절 오버레이 (2026-12-08)

`ProductCard`는 `soldOut`이 참일 때 PC·모바일 모두 썸네일 전체에 검정 30% 딤을 표시한다. 딤은 링크에 대한 포인터 이벤트를 막지 않는다. `soldOutPresentation="tile"`은 기획전 썸네일 가운데 흰색 The Future HOKA 24px Bold 700 `Sold Out`을 표시한다. `soldOutPresentation`을 생략하거나 `undefined` 또는 `"default"`를 전달하면 기본 PC·모바일별 라벨을 사용한다.

[HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0)의 Product Tiles에서 `Ratio Components (3:4)`의 품절 PC Semi-Large(293.6 × 391.47px)와 MO Small(183.5 × 244.67px)의 PNG와 텍스트 스타일을 확인했다. 작업 트리 출처는 `src/components/common/molecules/ProductCard/ProductCard.tsx`와 `ProductCard.recipe.tsx`다. 기록은 Codex, 2026-12-08T15:42:10+09:00이다.

Chromium에서 PC 1920·1431px과 모바일 375px로 기획전 카드의 초기 적용 결과를 확인했다. 품절 오버레이는 각각 293.59 × 367.19px, 306 × 382.70px, 176 × 220.11px로 상품 이미지 링크와 일치했다. 중앙 라벨은 세 화면에서 24px·700이고 옆 일반 카드에 오버레이가 없었다.

공통 딤 통일 후 Chromium PC 1431px과 모바일 375px에서 `/collection`과 `/products/preview-sold-out`의 품절 카드 딤이 모두 검정 30%이고 해당 썸네일 전체와 일치함을 확인했다. 기획전 라벨은 양쪽 24px, 기본 목록 라벨은 PC 36px·모바일 20px였다. 베스트/뉴 또한 코드에서 공통 `ProductCard.soldOut`을 사용하며, 확인한 MEN Best 고정 예시에는 품절 상품이 없었다. 작업 트리 출처는 위 공통 카드 파일이며 기록은 Codex, 2026-12-08T15:56:07+09:00이다.

## ProductCard 스타일 레시피 통합 2026-12-01

[ProductCard.recipe.tsx](../../src/components/common/molecules/ProductCard/ProductCard.recipe.tsx)가 `listing`·`showcase`·`history`의 루트, 본문 타이포·간격, 관심상품 위치와 품절·장바구니 외형을 관리한다. 같은 모듈에 상품상세에서 사용하는 `ProductIdentity`·`ProductPrice` 스타일을 둔다. `ProductCard`는 표시 데이터와 옵션, 색상 미리보기 및 관심상품 동작을 조합한다.

`variant`의 기본값은 `listing`, 썸네일과 본문 사이 간격을 제어하는 `thumbnailSpacing`의 기본값은 `default`다. 생략과 `undefined`는 같은 기본값을 사용한다. 썸네일 비율은 `ProductThumbnail`이 관리하고 본문 타이포와 단락 간격은 공통 레시피를 사용한다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

Codex가 커밋 `c103222b`의 소스와 레시피 적용 작업 트리를 Chromium PC 1440×900과 MO 390×844에서 대조했다. 카드·판매가 영역 전후 29쌍의 크기와 타이포 실측이 일치했고, 28쌍의 픽셀이 일치했다. 퍼블리싱 가이드 PC 한 쌍은 상품 이미지 영역에서 픽셀 차이가 있었다. Featured MEN Best에서 PC·MO의 색상 선택에 따른 대표 이미지 변경과 관심상품 토글, PC 호버 미리보기의 Escape 닫기를 확인했다. 출처는 이번 작업의 `ProductCard.tsx`, `ProductCard.recipe.tsx`, `HomeContent.tsx`, `home.recipe.tsx`와 전후 브라우저 캡처다.

## 주문 흐름 추천상품의 공통 레시피 2026-12-01

[OrderRecommendations.recipe.tsx](../../src/components/common/organisms/OrderRecommendations.recipe.tsx)가 장바구니, 빈 장바구니, 주문완료의 추천 영역을 관리한다. 세 화면은 `layout="carousel"`을 사용한다. `layout`의 생략과 `undefined`는 소형 목록을 유지한다. 추천 표시 데이터와 연결 책임은 기존 호출 화면에 있다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

PC는 장바구니 기준으로 콘텐츠 폭, 다섯 장 기준 카드 산정과 16px 카드 간격을 사용한다. MO는 빈 장바구니 기준으로 레일 좌우 여백 16px, 카드 폭 150px, 카드 간격 10px, 썸네일 150×200px를 사용한다. 제목은 PC 32px, MO 20px이며 굵기는 모두 Bold 700이다. 이 규격은 2026-11-30에 기록한 화면별 캐러셀 분기를 대체한다.

Codex가 PC 1440×900 및 MO 390×844에서 세 화면의 제목과 카드 폭·간격·첫 카드 위치가 플랫폼별로 동일함을 실측했다. PC 카드 폭은 약 243.4px였다. PC 이전·다음 버튼, MO 스와이프, 가로 넘침 부재를 확인했다. 출처는 사용자 브라우저 코멘트, 공통 레시피와 세 화면 연결의 작업 트리, 전후 스크린샷이다.

## 러닝세션 기준 추천상품 공통 레시피 2026-12-01

[ProductRecommendations.recipe.tsx](../../src/components/common/organisms/ProductRecommendations.recipe.tsx)는 러닝세션 로드 러닝 Essential, 상품상세 추천, 의류 상품상세의 다른 고객이 함께 본 상품에 적용한다. 제목은 러닝세션의 PC 36px Black 900과 MO 20px Bold 700을 사용한다. PC 1440px에서 첫 카드 폭 약 243.4px와 카드 간격 16px, MO 390px에서 150×200px 썸네일과 카드 간격 10px를 확인했다. 공통 본문은 `ProductCard`의 `showcase`를 사용하며 상품명은 PC 16px·MO 14px다. 이전 의류 상세의 소형 카드 표현은 이 영역에서 공통 `showcase`로 전환했다. 장바구니·빈 장바구니·주문완료의 PC 32px 그룹은 `OrderRecommendations.recipe.tsx`가 담당한다.

Codex가 PC 1440×900과 MO 390×844에서 세 영역의 전후 스크린샷을 촬영했다. 노출되는 영역끼리 제목·카드 크기·간격·첫 카드 위치와 상품명/가격 타이포가 플랫폼별로 일치했다. PC 이전·다음 버튼, MO 스와이프, 페이지 가로 넘침 부재를 확인했다. 장바구니는 PC 32px·MO 20px Bold 700임을 재확인했다. 출처는 사용자 브라우저 코멘트, `ProductRecommendations.tsx`와 레시피 및 두 호출 화면의 작업 트리다.

## 고객지원 본문과 탐색 프레임 (2026-12-01)

`CustomerCenterLayout`은 FAQ와 문의의 공통 제목·설명·본문·하단 액션을 구성한다. 마이페이지 진입점은 `section="mypage"`와 활성 메뉴·마지막 경로 이름을 전달해 `MyPageFrame`에서 표시한다. 기본 고객센터 호출부는 기존 SUPPORT 탐색 레이아웃을 사용한다. 문의의 목록·첨부·주문 선택은 기존 화면과 표시 데이터를 두 경로가 공유한다. [적용 경로 및 검증](routing.md#마이페이지-qa-경로-2026-12-01).

## 브레드크럼의 현재 경로 링크 (2026-12-01)

`Breadcrumb`의 선택적 `onNavigate`가 목록 복귀 같은 로컬 화면 전환을 처리하고 `true`를 반환하면 Next.js의 클라이언트 탐색을 취소한다. 각 항목의 `href`는 유지되므로 새 탭에서 목록 주소를 열 수 있다. 주문 화면은 현재 목록 URL에서 연 상세에만 기존 목록 복귀 동작을 연결한다. [적용 경로 및 검증](routing.md#주문취소반품-상세의-목록-경로-2026-12-01).

## 소셜 로그인 버튼 상태

공통 Button의 카카오·네이버 로그인은 호버 시 브랜드 배경에 검정을 6% 혼합한다. 키보드 포커스 시 기본 배경과 글자색에 4px 회색 외곽선을 표시한다.

## 추천상품 두 그룹의 목록 타이포와 간격 2026-12-01

두 추천상품 캐러셀은 `recommendationListRecipe`와 공통 `ProductCard`를 사용한다. `thumbnailSpacing="recommendation"`은 썸네일과 본문 사이 간격에 적용한다. 장바구니·빈 장바구니·주문완료 제목은 PC 32px Bold 700, 상품상세·러닝세션 추천 제목은 PC 36px Black 900이며 두 그룹의 모바일 제목은 20px Bold 700이다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

Figma 추천상품 프레임의 카드 사이 간격은 PC 16px·모바일 10px다. 썸네일은 기존 `showcase` 비율을 사용하고, 본문의 글자 규격과 단락 간격은 공통 정책을 적용한다. [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

Codex가 PC 1920×1080과 MO 375×844에서 11개 추천 영역의 제목·카드 간격·타이포를 실측하고 시안 캡처와 대조했다. PC 시안의 썸네일은 342×456px, 브라우저 장바구니는 약 339×425px다. 출처는 [HOKA Design](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC·MO 추천상품 프레임과 `ProductCard.recipe.tsx`, `ProductRecommendations.recipe.tsx`, `OrderRecommendations.recipe.tsx` 작업 트리다.

## 모바일 추천 상품 카드 글자 크기 (2026-12-14)

HKIT-3827 적용 시 2.5개 노출 추천 캐러셀의 모바일 성별·상품명·판매가·정상가·할인율과 원 단위를 14px로 표시했다. 모바일 Best sellers 원본에서는 카드 사이가 10px, 할인율과 판매가 사이가 8px이었다. 현재 카드 본문은 12월 17일 공통 정책을 적용한다. [당시 Main / PLP / PDP 시안](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP) · [상품 카드 본문 공통 정책](#상품-카드-본문-공통-정책-2026-12-17)

Codex가 Chromium에서 홈·상품상세·러닝세션·빈 장바구니·주문완료의 카드 글자 크기를 측정했다. 375px에서 14px, 1440px에서 16px이었다. 상품상세·러닝세션은 할인 상품의 정상가·할인율·원 단위까지 확인했다. 후속 대조에서 홈 판매가 원 단위를 400에서 700으로 맞추고, 375px의 홈·상품상세에서 500·700 굵기와 10px·8px 가로 간격을 실측했다.

## 문의 내용 접기와 답변 상시 표시 (2026-12-01)

고객센터와 마이페이지의 1:1 문의는 같은 `InquiryListItem`을 사용한다. 답변 완료 항목의 제목 버튼은 문의 본문·첨부·주문 상품을 접고 펼친다. 답변과 답변일은 접히는 영역 밖에서 표시한다. 접수 완료 항목은 기존 정적 문의를 표시한다. 출처는 `InquiryListContent.tsx` 작업 트리다. [동작 확인 경로](routing.md#문의-내용-접기와-답변-상시-표시-2026-12-01).

OrderProductSummary의 선택적 wishlist는 상품 이미지 오른쪽 위에 관심상품 토글을 표시한다. 전체 행을 버튼으로 쓰는 onClick과는 함께 사용할 수 없다.

## 마이페이지 회원등급 안내

`MembershipRewards`의 마이페이지와 고객센터 공통 회원등급 요약은 이번 달 등급 문구의 회원 이름을 PC·모바일 모두 Medium(500)으로 표시한다.

## 호카 런 클럽 목록 카드

PC 목록의 필터 버튼은 120px이고, 세션 사진은 직각 프레임을 채운다. 이미지 위 날짜·장소·거리는 32px, 제목과 일정 사이는 8px, 자세히 보기 위는 24px이다. 공통 Badge 기본 굵기는 Regular(400)이며 명시적인 weight를 우선한다. 출처는 RunningSessionPage, RunningSession.recipe와 Badge다.

세션 유무와 관계없이 같은 필터와 신청 내역 링크를 사용한다. PC는 라운드 탭 아래 오른쪽, 모바일은 러닝 유형 필터 오른쪽에 링크를 표시한다.

런 클럽 세션 상세의 포스터 상단 문구는 데스크톱 44px, 모바일 26px이며, 주소는 장소명 다음 줄에 tertiary(#777)로 표시하며 모바일 상단의 장소 주소와 예약금 안내 문구는 15px이다. 신청 시작 안내의 추가 하단 여백 24px을 제거했다. 신청 시작 안내 앞에는 clock-ten 아이콘(데스크톱 18px·모바일 16px)을 표시한다. 안내 문구는 데스크톱 16px·모바일 15px이며 한글은 600, 날짜와 시간의 숫자는 500이다.

## 약관 원문 표시 (2026-12-02)

LegalDocument는 푸터 약관 탭과 회원가입 약관 모달에서 문단·강조·목록·표를 표시한다. 약관 표 머리글은 PC·모바일 모두 Bold(700)이다. 셀 병합을 보존하고 좁은 화면에서는 표 안에서 가로 스크롤한다. 개인정보처리방침의 시행일은 원문에 명시된 2027년 1월 1일이다.

- 1:1 문의 빈 목록과 미리보기의 안내 제목은 black.100, PC 20px, 모바일 18px을 사용한다.

- 빈 장바구니 안내는 수평 중앙에 배치하며 모바일 버튼은 좌우 16px 안쪽 폭을 채운다.

- 개인 회원등급 요약 상단의 등급명은 PC·모바일 모두 36px, 굵기 900으로 표시한다.

- 공통 ModalDialog 패널은 PC·모바일의 모든 형태에서 외곽 그림자를 사용하지 않는다.

- 회원등급 쿠폰 혜택 목록의 마지막 항목도 모바일 하단 패딩 20px을 사용한다.

- FormField의 비활성 입력 라벨과 필수 표시는 black.100을 사용한다.

- 상품 카드 프로모션 문구는 PC·모바일 모두 Medium이며 관심상품·최근 본 상품 카드의 모바일 성별 표기는 13px이다.

- 회원 혜택의 쿠폰 안내는 ‘유효 기간’으로 표기한다.

- GNB Men과 Women의 Featured에는 Best, New, Triple Black 순서로 표시한다.

사이즈 선택기는 입고 알림 대상인 품절 옵션에만 종 아이콘을 표시하며, 알림 미제공 품절 옵션은 비활성화한다.

상품 목록과 홈, 회원 및 러닝세션의 화면별 글자 크기를 원래값으로 복원했다. 홈 Hero는 PC 84px·모바일 40px, 러닝세션 포스터 상단은 24px이며 기획전 제목은 PC 32px·모바일 24px이다.

상품 카드의 색상 미리보기는 썸네일이 6개 이하이면 화살표를 숨기고, 7개 이상이면 좌우 화살표로 가로 스크롤을 제공한다.

모바일 상품 목록 고정 카테고리 바의 필터 아이콘 오른쪽 끝은 헤더 메뉴 아이콘 오른쪽 끝과 맞춘다.

모바일 상품 상세의 프로모션·분류 정보와 상품명 영역 사이 간격은 8px이다.

모바일 상품 상세의 상품명과 가격 사이 간격은 12px이다.

## 드롭다운 필수 표시 (2026-12-15)

`Dropdown.showRequiredMark`는 생략하거나 `undefined`를 전달하면 기본값 `true`를 사용한다. `false`는 라벨의 별표만 숨기며 `required`는 Select의 필수 속성으로 계속 전달한다. 적용 화면과 확인 경로는 [주문 취소·반품 신청 필수 표시](routing.md#주문-취소반품-신청-필수-표시-2026-12-15)를 참고한다. 출처는 `src/components/common/atoms/Dropdown.tsx` 작업 트리다.

## 주문서 썸네일 배경 (HKIT-3876)

`OrderProductSummary.imageFit`의 기본값은 `contain`이다. 주문서 상품 요약은 `cropVertical`을 지정하고, 흰색 정사각형 프레임에서 `width: 100%`와 `height: auto`로 세로 중앙에 이미지를 배치한다. 프레임의 `overflow: hidden`으로 위아래 넘침을 자른다. 주문서의 기존 가장자리 색 추출은 제거했다. 출처는 `OrderProductSummary.tsx`·`CheckoutSummary.tsx` 작업 트리와 상품 상세 컬러칩을 기준으로 한 사용자 요청이다. [HKIT-3876](https://hokakorea.atlassian.net/jira/browse/HKIT-3876)
