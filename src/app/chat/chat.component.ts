import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from './gemini.service';
import { marked } from 'marked'; // <-- Add this import
import hljs, { HighlightOptions } from 'highlight.js';
@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
  providers: [GeminiService]
})
export class ChatComponent implements AfterViewInit {
  messages: { sender: 'user' | 'bot', text: string }[] = [];
  userInput = '';
  loading = false;
  sidebarCollapsed = false;
  activeChatIndex = 0;
  stopTyping = false; // Add this flag

  // Sidebar chat list support
  chatHistory = [
    { id: 1, title: 'Welcome Chat' },
    { id: 2, title: 'Payment Help' }
    // You can replace with real data or storage
  ];
  activeChatId = 1;

  @ViewChild('messagesContainer') messagesContainer!: ElementRef<HTMLDivElement>;

  editingIndex: number | null = null;
  editingText: string = '';

  constructor(private gemini: GeminiService) {}

  ngAfterViewInit() {
    this.scrollToBottom();
    // Delegate copy button click events for code blocks
    document.addEventListener('click', (event: any) => {
      if (event.target.closest('.copy-btn')) {
        const btn = event.target.closest('.copy-btn');
        const code = decodeURIComponent(btn.getAttribute('data-code'));
        navigator.clipboard.writeText(code);
        btn.innerHTML = '<span class="material-icons">check</span>';
        setTimeout(() => {
          btn.innerHTML = '<span class="material-icons">content_copy</span>';
        }, 1200);
      }
    });
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
      }
    }, 0);
  }

  async sendMessage() {
    if (!this.userInput.trim()) return;
    const userMsg = this.userInput;
    this.messages.push({ sender: 'user', text: userMsg });
    this.userInput = '';
    this.loading = true;
    this.stopTyping = false; // Reset stop flag
    this.scrollToBottom();
    try {
      const botMsg = await this.gemini.getGeminiResponse(userMsg);
      console.log(botMsg);
      await this.typeBotMessage(botMsg);
    } catch (e) {
      this.messages.push({ sender: 'bot', text: 'Error: Could not get response.' });
      this.scrollToBottom();
    }
    this.loading = false;
    this.scrollToBottom();
  }

  private async typeBotMessage(fullText: string) {
    this.messages.push({ sender: 'bot', text: '' });
    this.scrollToBottom();
    for (let i = 1; i <= fullText.length; i++) {
      if (this.stopTyping) break; // Stop if requested
      this.messages[this.messages.length - 1].text = fullText.slice(0, i);
      this.scrollToBottom();
      await this.delay(2); // Typing speed (ms per character)
    }
    this.loading = false;
    this.scrollToBottom();
  }

  stopBotTyping() {
    this.stopTyping = true;
    this.loading = false;
  }

  // Add this method to render Markdown as HTML
  renderMarkdown(text: string): string {
    const renderer = new marked.Renderer();
    renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
      const language = lang || '';
      const langClass = language ? `language-${language}` : '';
      const validLang = language && hljs.getLanguage(language) ? language : 'plaintext';
      const highlighted = hljs.highlight(validLang, text).value;
      // Add a copy button at the top right inside the code block container
      return `
        <div class="code-block-container" style="position:relative;">
          <button class="copy-btn" type="button" style="position:absolute;top:8px;right:8px;z-index:2;" data-code="${encodeURIComponent(text)}" title="Copy code">
            <span class="material-icons">content_copy</span>
          </button>
          <pre><code class="${langClass}">${highlighted}</code></pre>
        </div>
      `;
    };
    return marked.parse(text, { renderer }) as string;
  }

  // Returns an array of code block containers found in the markdown string
  detectCodeBlocks(markdown: string): { language: string, code: string }[] {
    const codeBlockRegex = /```(\w*)\s*([\s\S]*?)```/g;
    const containers: { language: string, code: string }[] = [];
    let match;
    while ((match = codeBlockRegex.exec(markdown)) !== null) {
      containers.push({
        language: match[1] || '',
        code: match[2].trim()
      });
    }
    return containers;
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  selectChat(index: number) {
    this.activeChatIndex = index;
    // TODO: Load messages for the selected chat if needed
  }

  startNewChat() {
    const newChat = { id: Date.now(), title: '' };
    this.chatHistory.push(newChat);
    this.activeChatIndex = this.chatHistory.length - 1;
    this.messages = [];
    this.userInput = '';
  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
  }

  editUserInput(idx: number, text: string) {
    this.editingIndex = idx;
    this.editingText = text;
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editingText = '';
  }

  async saveEdit(idx: number) {
    const newText = this.editingText.trim();
    if (!newText) return;
    this.messages[idx].text = newText;
    this.editingIndex = null;
    this.editingText = '';
    // Send edited message to API as a new message
    this.userInput = newText;
    await this.sendMessage();
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
