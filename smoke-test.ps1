# Smoke test the local backend `/api/chat` endpoint.
Param(
  [string]$Url = "http://localhost:4000/api/chat",
  [int]$Retries = 12,
  [int]$DelaySeconds = 5
)

Write-Host "Checking $Url (will retry up to $Retries times)..."
for ($i=1; $i -le $Retries; $i++) {
  try {
    $resp = Invoke-RestMethod -Method Post -Uri $Url -ContentType 'application/json' -Body (@{ message = "Ping" ; history = @() } | ConvertTo-Json) -TimeoutSec 10
    if ($null -ne $resp.reply) {
      Write-Host "Success: received reply:`n$($resp.reply)"
      exit 0
    } else {
      Write-Warning "No 'reply' field in response. Full response:`n$resp"
      exit 2
    }
  } catch {
    Write-Host "Attempt $i: endpoint not ready yet. Waiting $DelaySeconds seconds..."
    Start-Sleep -Seconds $DelaySeconds
  }
}

Write-Error "Endpoint did not respond after $Retries attempts. Ensure backend is running on http://localhost:4000 and try again."
exit 1
