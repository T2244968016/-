<template>
	<view class="classlist">
		<view class="loadingLayout" v-if="!classList.length && !noData">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="content">
			<navigator :url="'/pages/preview/preview?id=' + item._id" class="item" v-for="item in classList" :key="item._id">
				<image :src="item.smallPicurl" mode="aspectFill"></image>
			</navigator>
		</view>
		<view class="loadingLayout" v-if="classList.length || noData">
			<uni-load-more :status="noData?'noMore' : 'loading'"></uni-load-more>
		</view>
		<view class="safe-area-inset-bottom">
			
		</view>
	</view>
</template>

<script setup>
	import {ref} from 'vue'
	import { gotoHome } from '../../utils/common'
	import {onLoad,onReachBottom,onPullDownRefresh,onUnload} from '@dcloudio/uni-app'
	import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
	import {apiGetClassList,apiGetUserWallList} from '../../api/api'
	
	const classList = ref([])
	const noData = ref(false)
	
	// 定义data参数
	const queryParams = {
		pageNum:1,
		pageSize:12
	}
	
	// 页面名称
	let pageName ;
	
	onLoad((e) => {
		// console.log(e);
		let {id = null,name=null,type=null} = e
		if(id) queryParams.classid = id
		if(type) queryParams.type =type
		pageName = name
		uni.setNavigationBarTitle({
			title:name
		})
		// 执行获取分类列表方法
			getClassList()
	})
	
	// 触底加载更多
	onReachBottom(()=>{
		// console.log(123);
		if(noData.value) return
		queryParams.pageNum++
		getClassList()
	})
	
	// 下拉刷新
	onPullDownRefresh(() => {
		classList.value = []
		getClassList()
	})
	
	// 获取分类列表网络请求
	const getClassList = async () =>{
		let res 
		if(queryParams.classid) res = await apiGetClassList(queryParams)
		if(queryParams.type) res = await apiGetUserWallList(queryParams)
		classList.value = [...classList.value,...res.data]
		// 判断再次获取的数据是否满足条件
		if(queryParams.pageSize > res.data.length) noData.value = true
		uni.setStorageSync("storgClassList",classList.value)

		}
	
	// 分享给好友
	onShareAppMessage((e) => {
		return {
			title:"壁咚" + pageName,
			path:"/pages/classlist/classlist?id=" + queryParams.classid + "&name=" + pageName
		}
	})
	
	
	
	// 分享到朋友圈
	onShareTimeline(() => {
		return {
			title:"壁咚" + pageName,
			query:"id=" + queryParams.classid + "&name=" + pageName
		}
	})

// 
onUnload(() => {
	uni.removeStorageSync("storgClassList")
})
</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding: 5rpx;
		.item{
			height: 440rpx;
			image{
				display: block;
				width: 100%;
				height: 100%;
			}
		}
	}
}
</style>
