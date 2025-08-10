<template>
	<view class="homeLayout pageBg">
		<custom-nav-bar title="推荐"></custom-nav-bar>
		<view class="banner">
			<swiper indicator-dots="true" indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#fff"
				autoplay="true" interval="2000" circular="true">
				<swiper-item v-for="item in bannerList" :key="item._id">
					<navigator 
					v-if="item.target == 'miniProgram'" 
					class="like" 
					:url="item.url"
					target="miniProgram"
					:app-id="item.appid"
					>
						<image :src="item.picurl" mode="aspectFill"></image>
					</navigator>
					<navigator v-else class="like" :url="`/pages/classlist/classlist?${item.url}`">
						<image :src="item.picurl" mode="aspectFill"></image>
					</navigator>
				</swiper-item>
			</swiper>
		</view>
		<view class="notice">
			<view class="left">
				<uni-icons type="sound" size="20" color=""></uni-icons>
				<text class="text">公告</text>
			</view>
			<view class="center">
				<swiper vertical autoplay="true" interval="1500" circular="true" duration="300">
					<swiper-item v-for="item in noticeList" :key="item._id">
						<navigator :url="'/pages/notice/detail?id=' + item._id">
							{{item.title}}
						</navigator>
					</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="16" color="#333"></uni-icons>
			</view>
		</view>
		<view class="select">
			<common-title>
				<template #left>
					每日推荐
				</template>
				<template #right>
					<view class="date">
						<uni-icons type="calendar" size="18" color="">
						</uni-icons>
						<view class="text">
							<uni-dateformat :date="Date.now()" format="dd日"></uni-dateformat>
						</view>
					</view>
				</template>
			</common-title>
			<view class="content">
				<scroll-view scroll-x="true">
					<view class="box" v-for="item in DayRandomList" :key="item._id" @click="goPreview(item._id)">
						<image :src="item.smallPicurl" mode="aspectFill"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		<view class="theme">
			<common-title>
				<template #left>
					专题精选
				</template>
				<template #right>
					<navigator url="/pages/classify/classify" open-type="reLaunch" class="more">More+</navigator>
				</template>
			</common-title>
			<view class="content">
				<theme-item 
				v-for="item in classifyList" 
				:key="item._id"
				:item = "item"
				>
				</theme-item>
				<theme-item :isMore="true"></theme-item>
			</view>
		</view>

	</view>
</template>

<script setup>
	import {ref} from 'vue'
	import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
	import {apiGetBanner} from '../../api/api'
	import {apiGetDayRandom} from '../../api/api'
	import {apiGetNotice} from '../../api/api'
	import {apiGetclassify} from '../../api/api'
	
	const bannerList = ref([])
	
	const goPreview = (id) => {
		uni.navigateTo({
			url: "/pages/preview/preview?id="+ id
		})
		uni.setStorageSync("storgClassList",DayRandomList.value)
	}

	// 轮播图列表
	const getBanner = async () => {
		let res = await apiGetBanner();
		bannerList.value = res.data;
	}
	// 每日推荐列表
	const DayRandomList = ref([])
	const getDayRandom = async () => {
		let res = await apiGetDayRandom();
		DayRandomList.value = res.data
	}


	// 壁纸公告列表
	const noticeList = ref([])

	const getNotice = async () => {
		let res = await apiGetNotice({select: true})
		noticeList.value = res.data
		
	}

	// 专题精选
	const classifyList = ref([])
	
	const getClassify = async () => {
		let res = await apiGetclassify({select: true})
		classifyList.value = res.data
		
	}

	getClassify()
	getBanner()
	getDayRandom()
	getNotice()
	
	// 分享给好友
	onShareAppMessage((e) => {
		return {
			title:"壁咚",
			path:"/pages/index/index"
		}
	})
	
	// 分享到朋友圈
	onShareTimeline(() => {
		return {
			title:"壁咚"
		}
	})
	
</script>

<style lang="scss" scoped>
	.homeLayout {
		.banner {
			width: 750rpx;
			padding: 30rpx 0;

			swiper {
				width: 750rpx;
				height: 340rpx;

				&-item {
					width: 100%;
					height: 100%;
					padding: 0 30rpx;
					.like{
						width: 100%;
						height: 100%;
						image {
							width: 100%;
							height: 100%;
							border-radius: 10rpx;
						
						}
					}
				}
			}
		}

		.notice {
			width: 690rpx;
			height: 80rpx;
			line-height: 80rpx;
			background: #f9f9f9;
			margin: 0 auto;
			border-radius: 80rpx;
			display: flex;

			.left {
				width: 140rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				:deep() {
					.uni-icons {
						color: $brand-theme-color !important;
					}
				}

				.text {
					color: $brand-theme-color;
					font-weight: 600;
					font-size: 28rpx;
				}
			}

			.center {
				flex: 1;

				swiper {
					height: 100%;

					&-item {
						height: 100%;
						font-size: 30rpx;
						color: #666;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}
			}

			.right {
				width: 70rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

		.select {
			padding-top: 50rpx;

			.date {
				color: $brand-theme-color;
				display: flex;
				align-items: center;

				:deep() {
					.uni-icons {
						color: $brand-theme-color !important;
					}
				}

				.text {
					margin-left: 5rpx;
				}
			}

			.content {
				width: 720rpx;
				margin-left: 30rpx;
				margin-top: 30rpx;

				scroll-view {
					white-space: nowrap;

					.box {
						width: 200rpx;
						height: 430rpx;
						display: inline-block;
						margin-right: 15rpx;

						image {
							width: 100%;
							height: 100%;
							border-radius: 10rpx;
						}
					}

					.box:last-child {
						margin-right: 30rpx;
					}
				}
			}
		}

		.theme {
			padding: 50rpx 0;

			.more {
				font-size: 32rpx;
				color: #888;
			}

			.content {
				margin-top: 30rpx;
				padding: 0 30rpx;
				display: grid;
				gap: 15rpx;
				grid-template-columns: repeat(3, 1fr);
			}
		}
	}
</style>