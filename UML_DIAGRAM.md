# UML Class Diagram

This diagram illustrates the architecture of the React To-Do application, highlighting the data models, main UI components, and the integration with n8n for task syncing.

```mermaid
classDiagram
    class App {
        -tasks: Task[]
        -user: User
        -theme: string
        -view: string
        +handleAddTask(task: Task)
        +handleToggleTask(id: string)
        +handleUpdateUser(user: User)
    }

    class MainScreen {
        -webhookUrl: string
        -isSyncing: boolean
        -searchQuery: string
        +handleShareTasks()
        +handleWebhookUrlChange(url: string)
    }

    class SideMenu {
        +webhookUrl: string
        +onWebhookUrlChange(url: string)
    }

    class AiAssistantModal {
        -prompt: string
        -isLoading: boolean
        +handleGenerateTasks()
    }

    class Task {
        <<interface>>
        +id: string
        +name: string
        +date: string
        +time: string
        +priority: Priority
        +isDone: boolean
        +notes: string
    }

    class User {
        <<interface>>
        +name: string
        +email: string
    }

    class n8n {
        <<External System>>
        +Webhook URL
    }
    
    class GoogleGenAI {
        <<External Service>>
        +generateContent()
    }

    App *-- MainScreen : renders
    App *-- Task : manages list of
    App *-- User : manages
    MainScreen *-- SideMenu : renders
    MainScreen *-- AiAssistantModal : renders
    MainScreen ..> n8n : HTTP POST (Sync Tasks)
    AiAssistantModal ..> GoogleGenAI : API Call (Generate Tasks)
    
    note for MainScreen "handleShareTasks() sends\nfiltered tasks to n8n\nvia the configured Webhook URL"
```
