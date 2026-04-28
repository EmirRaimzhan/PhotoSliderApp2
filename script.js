const back = document.querySelector('#back');
const next = document.querySelector('#next');

const photos = ['https://plus.unsplash.com/premium_photo-1661962607720-d23f056f56e6?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=371&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://plus.unsplash.com/premium_photo-1675826927352-e99efbab36d8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://images.unsplash.com/uploads/14116941824817ba1f28e/78c8dff1?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'];
let i = 0;

next.addEventListener('click', () => {
    i++;
    if(i > photos.length -1) {
        i = 0;
    }

    document.querySelector('#pictures').src = photos [i];
})

back.addEventListener('click', () => {
    i--;
    if(i < 0) {
        i = photos.length -1;
    }

    document.querySelector('#pictures').src = photos [i];
})