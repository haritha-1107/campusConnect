$ErrorActionPreference = 'Stop'
$base = 'http://localhost:5000/api'

function CallApiJson {
  param(
    [string]$Method,
    [string]$Url,
    $Body = $null,
    [hashtable]$Headers = @{}
  )
  if ($Body -ne $null) {
    $json = $Body | ConvertTo-Json -Depth 8
    return Invoke-RestMethod -Method $Method -Uri $Url -Headers $Headers -ContentType 'application/json' -Body $json
  } else {
    return Invoke-RestMethod -Method $Method -Uri $Url -Headers $Headers
  }
}

Write-Host '== Health =='
try { CallApiJson -Method GET -Url "$base/health" | ConvertTo-Json -Depth 5 } catch { Write-Host 'Health check failed' }

Write-Host '== Admin login =='
$admin = CallApiJson -Method POST -Url "$base/auth/login" -Body @{ email='admin@campus.edu'; password='Admin@123' }
$adminToken = $admin.token
$adminHeaders = @{ Authorization = "Bearer $adminToken" }

Write-Host '== Admin stats =='
CallApiJson -Method GET -Url "$base/admin/stats" -Headers $adminHeaders | ConvertTo-Json -Depth 5

Write-Host '== Create announcement =='
$ann = CallApiJson -Method POST -Url "$base/announcements" -Headers $adminHeaders -Body @{ title='E2E Ann'; message='Automated' }
$annId = $ann._id

Write-Host '== Create event =='
$event = CallApiJson -Method POST -Url "$base/events" -Headers $adminHeaders -Body @{ title='E2E Event'; description='Automated'; date=(Get-Date).AddDays(2).ToString('o') }
$eventId = $event._id

Write-Host '== Student login =='
$student = CallApiJson -Method POST -Url "$base/auth/login" -Body @{ email='student@campus.edu'; password='Student@123' }
$studentHeaders = @{ Authorization = "Bearer $($student.token)" }

Write-Host '== Student register for event =='
$reg = CallApiJson -Method POST -Url "$base/events/$eventId/register" -Headers $studentHeaders
$reg | ConvertTo-Json -Depth 5

Write-Host '== Cleanup announcement =='
CallApiJson -Method DELETE -Url "$base/announcements/$annId" -Headers $adminHeaders | ConvertTo-Json -Depth 5

Write-Host '== Summary =='
@{ ok=$true; eventId=$eventId; annId=$annId; registration=$reg.message } | ConvertTo-Json -Depth 5
