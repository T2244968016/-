<template>
	<view class="preview" v-if="currentInfo">
		<swiper :current="currentIndex" circular @change="swiperChange">
			<swiper-item v-for="(item,index) in classList" :key="item._id">
				<image v-if="readImgs.includes(index)" @click="maskChange" :src="item.picurl" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

		<view class="mask" v-if="maskState">
			<view class="goBack" :style="{top:getstatusBarHeight() + 'px'}" @click="goBack">
				<uni-icons type="back" size="20"></uni-icons>
			</view>
			<view class="count">
				{{currentIndex+1}} / {{classList.length}} 
			</view>
			<view class="time">
				<uni-dateformat :date="new Date()" format="hh:mm"></uni-dateformat>
			</view>
			<view class="date">
				<uni-dateformat :date="new Date()" format="MM月dd日"></uni-dateformat>
			</view>
			<view class="footer">
				<view class="box">
					<uni-icons type="info" size="26"></uni-icons>
					<view class="text" @click="clickInfo">
						信息
					</view>
				</view>
				<view class="box" @click="clickScore">
					<uni-icons type="star" size="26"></uni-icons>
					<view class="text">
						{{currentInfo.score}}分
					</view>
				</view>
				<view class="box" @click="clickDownload">
					<uni-icons type="download" size="26"></uni-icons>
					<view class="text">
						下载
					</view>
				</view>
			</view>
		</view>
		<uni-popup ref="infoPopup" type="bottom">
			<view class="infoPopup">
				<view class="popHeader">
					<view class="">

					</view>
					<view class="title">
						壁纸信息
					</view>
					<view class="close" @click="clickInfoClose">
						<uni-icons type="closeempty" size="18" color="#999"></uni-icons>
					</view>
				</view>
				<scroll-view scroll-y="true">
					<view class="content">
						<view class="row">
							<view class="label">壁纸ID：</view>
							<text selectable class="value">{{currentInfo._id}}</text>
						</view>

						<!-- <view class="row">
							<view class="label">分类：</view>
							<text class="value class">明星美女</text>
						</view> -->

						<view class="row">
							<view class="label">发布者：</view>
							<text class="value">{{currentInfo.nickname}}</text>
						</view>

						<view class="row">
							<text class="label">评分：</text>
							<view class='value roteBox'>
								<uni-rate readonly touchable :value="currentInfo.score" size="20" />
								<text class="score">{{currentInfo.score}}分</text>
							</view>
						</view>

						<view class="row">
							<text class="label">摘要：</text>
							<view class='value'>
								{{currentInfo.description}}
							</view>
						</view>

						<view class="row">
							<text class="label">标签：</text>
							<view class='value tabs'>
								<view class="tab" v-for="tab in currentInfo.tabs" :key="tab">
									{{tab}}
								</view>
							</view>
						</view>
						<view class="copyright">声明：本图片来用户投稿，非商业使用，用于免费学习。</view>
						<view class="safe-area-inset-bottom">
							
						</view>
					</view>
				</scroll-view>
			</view>
		</uni-popup>
		<uni-popup ref="scorePopup" :is-mask-click="false">
			<view class="scorePopup">
				<view class="popHeader">
					<view class="">
				
					</view>
					<view class="title">
						{{isScore ? '评分过了~' : '壁纸评分'}}
					</view>
					<view class="close" @click="clickScoreClose">
						<uni-icons type="closeempty" size="18" color="#999"></uni-icons>
					</view>
				</view>
				<view class="content">
					<uni-rate v-model="userScore" allowHalf  :disabled="isScore" disabled-color="#FFCA3E"/>
					<text class="text">{{userScore}}分</text>
				</view>
				<view class="footer">
					<button @click="submitScore" :disabled="!userScore || isScore" type="default" size="mini" plain="true">确认评分</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import {ref} from 'vue';
	import {getstatusBarHeight} from '@/utils/system.js'
	import {onLoad} from '@dcloudio/uni-app'
	import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
	import { apiGetSetupScore } from '../../api/api';
	import { apiGetDownloadWall,apiGetDetailWall} from '../../api/api';
	// 判断是否有评分
	const isScore = ref(false)

	// 点击弹窗
	const infoPopup = ref(null)
	const clickInfo = () => {
		infoPopup.value.open()
	}

	// 遮罩层状态
	const maskState = ref(true)
	const maskChange = () => {
		maskState.value = !maskState.value
	}
	
	// 关闭弹窗
	const clickInfoClose = () => {
		infoPopup.value.close()
	}
	
	// 评分弹窗
	const scorePopup = ref(null)
	const clickScore = () => {
		if(currentInfo.value.userScore){
			isScore.value = true
			userScore.value = currentInfo.value.userScore
		}
		scorePopup.value.open()
	}
	
	// 评分弹窗关闭
	const clickScoreClose = () => {
		scorePopup.value.close()
		userScore.value = 0
		isScore.value = false
	}
	
	// 用户评分
	const userScore = ref(0)
	
	// 确认评分
	const submitScore = async () => {
		uni.showLoading({
			title:"加载中..."
		})
		// console.log(userScore.value);
		let {classid,_id:wallId} = currentInfo.value
		let res = await apiGetSetupScore({
			classid,
			wallId,
			userScore:userScore.value
		})
		uni.hideLoading()
		if(res.errCode == 0){
			uni.showToast({
				title:"评分成功",
				icon:'none'
			})
			classList.value[currentIndex.value].userScore = userScore.value
			// 更新缓存里的值
			uni.setStorageSync("storgClassList",classList.value)
			clickScoreClose()
		}
		console.log(res);
	}
	
	// 点击返回
	const goBack = () => {
		uni.navigateBack({
			success() {
				
			},
			fail(err) {
				uni.reLaunch({
					url:"/pages/index/index"
				})
			}
		})
	}
	
	
	const classList = ref([])
	// 获取缓存数据
	const storgClassList = uni.getStorageSync("storgClassList") || []
	// console.log(storgClassList);
	classList.value = storgClassList.map(item => {
		return {
			// 将缓存数据原样copy到数据中			
			...item,
			picurl:item.smallPicurl.replace("_small.webp",".jpg")
		}
	})
	
	// 获取当前id
	const currentId = ref(null)
	
	// 当前的索引
	const currentIndex = ref(0)
	
	// 接收分类列表传递的id
	onLoad(async(e) => {
		currentId.value = e.id
		if(e.type == "share"){
			let res = await apiGetDetailWall({id:currentId.value})
			classList.value = res.data.map(item => {
				return {
					...item,
					picurl:item.smallPicurl.replace("_small.webp",".jpg")
				}
			})
		}
		currentIndex.value = classList.value.findIndex(item => item._id == currentId.value)
		currentInfo.value = classList.value[currentIndex.value]
		readImgFun()
	})
	
	// 看过的图
	const readImgs = ref([])
	
	// 封装存储已读图片的方法
	function readImgFun(){
		readImgs.value.push(
		currentIndex.value <=0 ? classList.value.length-1 : currentIndex.value-1,
		currentIndex.value,
		currentIndex.value >= classList.value.length-1 ? 0 : currentIndex.value+1
		)
		// 对数组进行去重，保持数组唯一性
		readImgs.value = [...new Set(readImgs.value)]
	}
	
	// 滑动页面修改页面
	const swiperChange = (e) => {
		currentIndex.value = e.detail.current
		currentInfo.value = classList.value[currentIndex.value]
		readImgFun()
	}
	
	// 当前信息
	const currentInfo = ref(null)
	
	// 点击下载
	const clickDownload = async () => {
		// #ifdef H5
			uni.showModal({
				content:"请长按保存壁纸",
				showCancel:false
			})
		// #endif
		
		// #ifndef H5
		try{
		uni.showLoading({
			title:"下载中",
			mask:true
		})
		
		let {classid,_id:wallId} = currentInfo.value
		let res = await apiGetDownloadWall({
			classid,
			wallId
		})
		if(res.errCode != 0) throw res 
			uni.getImageInfo({
				src:currentInfo.value.picurl,
				success(res) {
					uni.saveImageToPhotosAlbum({
						filePath:res.path,
						success(res) {
							uni.showToast({
								title:"保存成功，请到相册查看",
								icon:'none'
							})
						},
						fail(err) {
							if(err.errMsg == 'saveImageToPhotosAlbum:fail cancel'){
								uni.showToast({
									title:"保存失败，请重新点击下载",
									icon:'none'
								})
								return 
							}
							uni.showModal({
								title:"授权提示",
								content:"需要授权保存到相册",
								success(res) {
									if(res.confirm){
										uni.openSetting({
											success(setting) {
												console.log(setting);
												if(setting.authSetting['scope.writePhotosAlbum']){
													uni.showToast({
														title:'授权成功',
														icon:'none'
													})
												}else{
													uni.showToast({
														title:'授权失败',
														icon:'none'
													})
												}
											}
										})
									}
								}
							})
						},
						complete:()=>{
							uni.hideLoading()
						}
					})
				}
			})
		}catch(err){
			console.log(err);
			uni.hideLoading()
		}
		// #endif
	}
	
	
	// 分享给好友
	onShareAppMessage((e) => {
		return {
			title:"壁咚",
			path:"/pages/preview/preview?id="+ currentId.value + "&type=share"
		}
	})
	
	
	
	// 分享到朋友圈
	onShareTimeline(() => {
		return {
			title:"壁咚",
			query:"id=" + currentId.value + "&type=share"
		}
	})
	
</script>

<style lang="scss" scoped>
	.preview {
		width: 100%;
		height: 100vh;
		position: relative;

		swiper {
			width: 100%;
			height: 100%;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.mask {

			// 父级紧邻的子元素
			&>view {
				position: absolute;
				left: 0;
				margin: auto;
				right: 0;
				width: fit-content;
				color: #fff;
			}

			.goBack {
				width: 60rpx;
				height: 60rpx;
				background: rgba(0, 0, 0, 0.5);
				left: 30rpx;
				margin-left: 0;
				border-radius: 100rpx;
				top:0;
				backdrop-filter: blur(10rpx);
				border: 1rpx solid rgba(255, 255, 255, 0.3);
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.count {
				top: 10vh;
				margin: auto;
				// width: fit-content;//有多少内容，宽度就多大
				background: rgba(0, 0, 0, 0.3);
				font-size: 28rpx;
				border-radius: 40rpx;
				padding: 10rpx 30rpx;
				text-align: center;
				backdrop-filter: blur(10rpx); //模糊
			}

			.time {
				font-size: 140rpx;
				top: calc(10vh + 80rpx);
				font-weight: 200;
				line-height: 1em;
				text-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
			}

			.date {
				font-size: 34rpx;
				top: calc(10vh + 230rpx);
				text-shadow: 0 2rpx rgba(0, 0, 0, 0.3);
			}

			.footer {
				display: flex;
				justify-content: space-around;
				align-items: center;
				border-radius: 120rpx;
				// padding: 20rpx;
				background: rgba(255, 255, 255, 0.8);
				bottom: 10vh;
				width: 65vw;
				height: 120rpx;
				color: #000;
				box-shadow: 0 2rpx 0 rgba(0, 0, 0, 0.1);
				backdrop-filter: blur(20rpx);

				.box {
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					padding: 2rpx 12rpx; //增加触碰区域

					.text {
						font-size: 26rpx;
						color: $text-font-color-2;
					}
				}
			}
		}

		.infoPopup {
			background: #fff;
			padding: 30rpx;
			border-radius: 30rpx 30rpx 0 0;
			overflow: hidden;

			.popHeader {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.title {
					color: $text-font-color-2;
					font-size: 26rpx;
				}

				.close {
					padding: 6rpx;
				}
			}

			scroll-view {
				max-height: 60vh;

				.content {
					.row {
						display: flex;
						padding: 16rpx 0;
						font-size: 32rpx;
						line-height: 1.7em;

						.label {
							color: $text-font-color-3;
							width: 140rpx;
							text-align: right;
							font-size: 30rpx;
						}

						.value {
							flex: 1;
							width: 0;
						}

						.roteBox {
							display: flex;
							align-items: center;

							.score {
								font-size: 26rpx;
								color: $text-font-color-2;
								padding-left: 10rpx;
							}
						}

						.tabs {
							display: flex;
							flex-wrap: wrap;

							.tab {
								border: 1px solid $brand-theme-color;
								color: $brand-theme-color;
								font-size: 24rpx;
								padding: 10rpx 30rpx;
								border-radius: 40rpx;
								line-height: 1em;
								margin: 0 10rpx 10rpx 0;
							}
						}

						.class {
							color: $brand-theme-color;
						}
					}

					.copyright {
						font-size: 28rpx;
						padding: 20rpx;
						background: #F6F6F6;
						color: #666;
						border-radius: 10rpx;
						margin: 20rpx 0;
						line-height: 1.6em;
					}
				}
			}
		}
		
		.scorePopup{
			background: #fff;
			padding: 30rpx;
			width: 70vw;
			border-radius: 30rpx;
			overflow: hidden;
			.popHeader {
				display: flex;
				justify-content: space-between;
				align-items: center;
			
				.title {
					color: $text-font-color-2;
					font-size: 26rpx;
				}
			
				.close {
					padding: 6rpx;
				}
			}
			.content{
				display: flex;
				padding: 30rpx 0;
				justify-content: center;
				align-items: center;
				.text{
					color: #FFCA3E;
					padding-left: 10rpx;
					width: 80rpx;
					line-height: 1em;
					text-align: right;
				}
			}
			.footer{
				padding: 10rpx 0;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}
	}
</style>