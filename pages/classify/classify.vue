<template>
	<view class="classLayout pageBg">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classify">
			<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
	import {apiGetclassify} from '../../api/api'
	import {ref} from 'vue'
	import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
	
	// 分类页面
	const classifyList = ref([])
	
	const getClassify = async () => {
		let res = await apiGetclassify({
			pageSize:15
		})
		classifyList.value = res.data
		
	}
	
	getClassify()
	
	// 分享给好友
	onShareAppMessage((e) => {
		return {
			title:"壁咚精选分类",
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
.classify{
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3,1fr);
	gap: 15rpx;
}
</style>
