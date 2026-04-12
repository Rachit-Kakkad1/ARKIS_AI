import { exec, spawn } from 'child_process'
import { platform } from 'os'
import { ExecutionResult } from './types'
import type { CommandMapper } from './types'

interface CommandEntry {
  mapper: CommandMapper
}

const COMMAND_ALLOWLIST: Record<string, CommandEntry> = {
  shutdown: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['shutdown', '/s', '/t', '5']
      }
      return ['sudo', 'shutdown', '-h', 'now']
    }
  },
  restart: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['shutdown', '/r', '/t', '5']
      }
      return ['sudo', 'reboot']
    }
  },
  lock: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['rundll32.exe', 'user32.dll,LockWorkStation']
      }
      if (platform() === 'darwin') {
        return ['pmset', 'displaysleepnow']
      }
      return ['loginctl', 'lock-session', '1']
    }
  },
  sleep: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['rundll32.exe', 'powrprof.dll,SetSuspendState', '0', '1', '0']
      }
      if (platform() === 'darwin') {
        return ['pmset', 'sleepnow']
      }
      return ['systemctl', 'suspend']
    }
  },
  hibernate: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['rundll32.exe', 'powrprof.dll,SetSuspendState', '1', '1', '0']
      }
      return ['systemctl', 'hibernate']
    }
  },
  open_browser: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['cmd', '/c', 'start https://www.google.com']
      }
      if (platform() === 'darwin') {
        return ['open', '-a', 'Safari']
      }
      return ['xdg-open', 'https://www.google.com']
    }
  },
  open_vscode: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['code']
      }
      if (platform() === 'darwin') {
        return ['open', '-a', 'Visual Studio Code']
      }
      return ['code']
    }
  },
  open_terminal: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['cmd.exe']
      }
      if (platform() === 'darwin') {
        return ['open', '-a', 'Terminal']
      }
      return ['gnome-terminal']
    }
  },
  open_explorer: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['explorer']
      }
      if (platform() === 'darwin') {
        return ['open', '.']
      }
      return ['xdg-open', '.']
    }
  },
  volume_up: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['powershell.exe', '-Command', '(Get-AudioDevice -PlaybackDevice).Volume += 5']
      }
      return ['pactl', 'set-sink-volume', '@DEFAULT_SINK@', '+5%']
    }
  },
  volume_down: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['powershell.exe', '-Command', '(Get-AudioDevice -PlaybackDevice).Volume -= 5']
      }
      return ['pactl', 'set-sink-volume', '@DEFAULT_SINK@', '-5%']
    }
  },
  volume_mute: {
    mapper: () => {
      if (platform() === 'win32') {
        return ['powershell.exe', '-Command', '(Get-AudioDevice -PlaybackDevice).Mute = $true']
      }
      return ['pactl', 'set-sink-mute', '@DEFAULT_SINK@', 'toggle']
    }
  },
  get_time: {
    mapper: () => 'noop'
  },
  get_date: {
    mapper: () => 'noop'
  },
  get_battery: {
    mapper: () => 'noop'
  },
  minimize_window: {
    mapper: () => 'noop'
  },
  maximize_window: {
    mapper: () => 'noop'
  },
  close_window: {
    mapper: () => 'noop'
  },
  screenshot: {
    mapper: () => 'noop'
  },
  toggle_overlay: {
    mapper: () => 'noop'
  }
}

export function isAllowedAction(action: string): boolean {
  return action in COMMAND_ALLOWLIST
}

export async function executeAction(action: string): Promise<ExecutionResult> {
  if (!isAllowedAction(action)) {
    return { success: false, error: `Action not allowed: ${action}` }
  }

  const entry = COMMAND_ALLOWLIST[action]
  if (!entry) {
    return { success: false, error: `No command mapper for: ${action}` }
  }

  try {
    const mapper = entry.mapper
    const command = mapper()

    if (command === 'noop') {
      return { success: true, result: `Action ${action} handled externally` }
    }

    if (Array.isArray(command)) {
      if (command.length === 0) {
        return { success: true, result: `No command to execute for ${action}` }
      }
      const [cmd, ...args] = command
      return executeCommand(cmd, args)
    } else {
      return executeShell(command)
    }
  } catch (error) {
    return { success: false, error: `Execution failed: ${error}` }
  }
}

function executeCommand(cmd: string, args: string[]): Promise<ExecutionResult> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      detached: true,
      stdio: 'ignore',
      shell: false,
      windowsHide: true
    })

    child.on('error', (err) => {
      resolve({ success: false, error: err.message })
    })

    child.on('spawn', () => {
      child.unref()
      setTimeout(() => {
        resolve({ success: true, result: `Executed: ${cmd} ${args.join(' ')}` })
      }, 500)
    })

    setTimeout(() => {
      resolve({ success: true, result: `Executed: ${cmd} ${args.join(' ')}` })
    }, 2000)
  })
}

function executeShell(command: string): Promise<ExecutionResult> {
  return new Promise((resolve) => {
    exec(command, { windowsHide: true }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, result: stdout || stderr || 'Command executed' })
      }
    })
  })
}

export function getAllowedActions(): string[] {
  return Object.keys(COMMAND_ALLOWLIST)
}

export function getCommandForAction(action: string): string | string[] | undefined {
  const entry = COMMAND_ALLOWLIST[action]
  return entry?.mapper()
}
