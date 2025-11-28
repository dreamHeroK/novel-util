// 小说阅读助手 - 快捷键翻页
// 按右方向键自动点击下一页或下一章按钮

(function() {
  'use strict';

  // 下一页/下一章的关键词（支持中英文）
  const nextPageKeywords = [
    '下一页',
    '下一章',
    '下一頁',
    '下一章節',
    'next',
    'next page',
    'next chapter',
    'nextpage',
    'nextchapter'
  ];

  const previousPageKeywords = [
    '上一页',
    '上一章',
    '上一頁',
    '上一章節',
    'previous',
    'previous page',
    'previous chapter',
    'previouspage',
    'previouschapter'
  ];


  // 查找包含关键词的元素
  function findButton(keywords) {
    // 查找所有可能的按钮和链接元素
    const selectors = [
      'a', 'button', 'div', 'span', 'input[type="button"]', 
      'input[type="submit"]', '[role="button"]'
    ];

    // 遍历所有元素
    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector);
      
      for (const element of elements) {
        // 检查元素的文本内容、title、aria-label等属性
        const text = (element.textContent || '').trim().toLowerCase();
        const title = (element.title || '').trim().toLowerCase();
        const ariaLabel = (element.getAttribute('aria-label') || '').trim().toLowerCase();
        const className = (element.className || '').toLowerCase();
        const id = (element.id || '').toLowerCase();
        const href = (element.href || '').toLowerCase();
        
        // 合并所有文本内容
        const allText = `${text} ${title} ${ariaLabel} ${className} ${id} ${href}`;
        
        // 检查是否包含关键词
        for (const keyword of keywords) {
          if (allText.includes(keyword.toLowerCase())) {
            // 检查元素是否可见
            const style = window.getComputedStyle(element);
            if (style.display !== 'none' && 
                style.visibility !== 'hidden' && 
                style.opacity !== '0') {
              return element;
            }
          }
        }
      }
    }

    return null;
  }

  // 点击元素
  function clickNextButton(type = 'next') {
    const button = findButton(type === 'next' ? nextPageKeywords : previousPageKeywords);
    
    if (button) {
      try {
        // 尝试多种点击方式
        if (button.click) {
          button.click();
          console.log('已点击下一页按钮:', button.textContent || button.title || button.className);
          return true;
        } else if (button.href) {
          // 如果是链接，直接跳转
          window.location.href = button.href;
          return true;
        } else {
          // 触发点击事件
          const event = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window
          });
          button.dispatchEvent(event);
          return true;
        }
      } catch (error) {
        console.error('点击按钮时出错:', error);
        return false;
      }
    }
    
    return false;
  }

  // 监听键盘事件
  document.addEventListener('keydown', function(event) {
    // 检查是否按下了右方向键
    // 排除在输入框中的情况
    const isInputFocused = document.activeElement && (
      document.activeElement.tagName === 'INPUT' ||
      document.activeElement.tagName === 'TEXTAREA' ||
      document.activeElement.isContentEditable
    );

    if (event.key === 'ArrowRight' || event.keyCode === 39) {
      // 如果焦点在输入框中，不执行操作
      if (isInputFocused) {
        return;
      }

      // 阻止默认行为（页面滚动）
      event.preventDefault();
      event.stopPropagation();

      // 尝试点击下一页按钮
      const clicked = clickNextButton('next');
      
      if (!clicked) {
        console.log('未找到下一页或下一章按钮');
      }
    }
    if (event.key === 'ArrowLeft' || event.keyCode === 37) {
      // 如果焦点在输入框中，不执行操作
      if (isInputFocused) {
        return;
      }
      
      // 阻止默认行为（页面滚动）
      event.preventDefault();
      event.stopPropagation();

      // 尝试点击上一页按钮
      const clicked = clickNextButton('previous');
      
      if (!clicked) {
        console.log('未找到上一页或上一章按钮');
      }
    }
  }, true);

  console.log('小说阅读助手已加载 - 按右方向键可自动翻页');
})();

