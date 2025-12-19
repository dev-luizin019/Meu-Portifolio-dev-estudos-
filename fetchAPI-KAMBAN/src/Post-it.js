class PostIt {
    constructor(title,task,status,startDate,endDate){
        this.title = title, 
        this.task = task, 
        this.status = status
        // to do, doing, done, late
        this.startDate = startDate
        this.endDate = endDate
        this.checkStatus()
    }
    checkStatus(){
        if(this.status != 'done'){const today = new Date().getTime()
        const endDateformat = new Date(this.endDate).getTime()
        if(today > endDateformat){
            this.status = 'late'
        }}
    }
}

export default PostIt