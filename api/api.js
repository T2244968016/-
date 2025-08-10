import {request} from "@/utils/request.js"

export function apiGetBanner(){
	return request({
		url:"/homeBanner"		
	})	
}

export function apiGetDayRandom(){
	return request({
		url:"/randomWall",
		})
}

export function apiGetNotice(data= {}){
	return request({
		url:"/wallNewsList",
		data
		})
}

// 专题精选
export function apiGetclassify(data = {}){
	return request({
		url:"/classify",
		data
		})
}

export function apiGetClassList (data = {}){
	return request({
		url:"/wallList",
		data
		})
}

// 壁纸评分接口
export function apiGetSetupScore (data = {}){
	return request({
		url:"/setupScore",
		data
		})
}

// 壁纸下载记录
export function apiGetDownloadWall (data = {}){
	return request({
		url:"/downloadWall",
		data
		})
}

// 单张壁纸详情
export function apiGetDetailWall (data = {}){
	return request({
		url:"/detailWall",
		data
		})
}

// 用户个人信息
export function apiGetUserInfo (data = {}){
	return request({
		url:"/userInfo",
		data
		})
}

// 我的下载/评分
export function apiGetUserWallList (data = {}){
	return request({
		url:"/userWallList",
		data
		})
}

// 壁纸咨询公告列表
export function apiGetWallNewsList (data = {}){
	return request({
		url:"/wallNewsList",
		data
		})
}

// 壁纸咨询详情
export function apiGetWallNewsDetail (data = {}){
	return request({
		url:"/wallNewsDetail",
		data
		})
}


// 搜索壁纸
export function apiGetSearchWall (data = {}){
	return request({
		url:"/searchWall",
		data
		})
}